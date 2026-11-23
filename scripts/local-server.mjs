/**
 * Run the built site on your own machine, form handler included. No deploy needed.
 *
 *   npm run build          (once, and again after any change)
 *   npm run preview:local  then open http://127.0.0.1:4400
 *
 * It serves dist/ the way Netlify does (page.html for /page, the _redirects rules,
 * a real 404) and answers POST /api/lead with the SAME handler code the live site
 * uses (src/lib/lead-handler.js), so validation, bot checks and uploads behave the
 * same.
 *
 * DRY RUN (default). Nothing leaves your computer. Each submission is checked and
 * saved to reports/local-leads/<reference>.txt (readable), .json (exactly what would
 * be sent to n8n) and a <reference>-files/ folder holding any uploads.
 *
 * LIVE MODE (optional). Create site/local.config.json (it is gitignored) holding
 * webhookUrl, serviceWebhookUrl (optional) and webhookKey: the same settings the Netlify
 * function reads. Point them at TEST webhooks, never the live ones.
 */
import http from 'node:http';
import { readFileSync, existsSync, statSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, extname, normalize } from 'node:path';
import { handleLead } from '../src/lib/lead-handler.js';

const ROOT = new URL('../', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const DIST = join(ROOT, 'dist');
const OUT = join(ROOT, 'reports', 'local-leads');
const PORT = Number(process.env.PORT || 4400);

if (!existsSync(join(DIST, 'index.html'))) {
  console.error('dist/ is empty. Run  npm run build  first.');
  process.exit(1);
}

let live = null;
const cfgPath = join(ROOT, 'local.config.json');
if (existsSync(cfgPath)) {
  try {
    const cfg = JSON.parse(readFileSync(cfgPath, 'utf8'));
    if (cfg.webhookUrl && cfg.webhookKey && !cfg.dryRun) live = cfg;
  } catch {
    console.warn('local.config.json could not be read, staying in dry run.');
  }
}

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.pdf': 'application/pdf',
};

/** Exact path redirects from dist/_redirects (the pattern rules are skipped). */
const redirects = new Map();
const redirectsFile = join(DIST, '_redirects');
if (existsSync(redirectsFile)) {
  for (const line of readFileSync(redirectsFile, 'utf8').split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#') || /[*^(]/.test(t.split(/\s+/)[0])) continue;
    const [from, to, status] = t.split(/\s+/);
    if (from && to && from.startsWith('/')) {
      redirects.set(from, { to, status: Number(String(status || '301').replace('!', '')) || 301 });
    }
  }
}

function fileFor(pathname) {
  let p;
  try {
    p = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  const safe = normalize(p).replace(/^([/\\])+/, '');
  if (safe.includes('..')) return null;
  const base = join(DIST, safe);
  for (const c of [base, `${base}.html`, join(base, 'index.html')]) {
    if (existsSync(c) && statSync(c).isFile()) return c;
  }
  return null;
}

/** What a dry run does instead of calling n8n: save the payload where you can read it. */
function dryRunFetch() {
  return async (_url, init) => {
    const payload = JSON.parse(init.body);
    mkdirSync(OUT, { recursive: true });
    const base = join(OUT, payload.ref);
    const files = payload.files ?? [];
    if (files.length) {
      mkdirSync(`${base}-files`, { recursive: true });
      for (const f of files) {
        writeFileSync(join(`${base}-files`, f.name), Buffer.from(f.data, 'base64'));
        f.data = `(saved in ${payload.ref}-files/${f.name})`;
      }
    }
    writeFileSync(`${base}.json`, JSON.stringify(payload, null, 2));
    const lines = [`${payload.type.toUpperCase()}  ${payload.ref}  ${payload.receivedAt}`, ''];
    const sections = payload.schema ?? [{ section: 'Answers', items: Object.keys(payload.lead).map((k) => ({ name: k, label: k })) }];
    for (const s of sections) {
      const rows = s.items.filter((i) => {
        const v = payload.lead[i.name];
        return v !== '' && v != null && !(Array.isArray(v) && !v.length);
      });
      if (!rows.length) continue;
      lines.push(`== ${s.section} ==`);
      for (const i of rows) {
        const v = payload.lead[i.name];
        lines.push(`${i.label}: ${Array.isArray(v) ? v.join(', ') : v}`);
      }
      lines.push('');
    }
    if (files.length) lines.push(`Files: ${files.map((f) => f.name).join(', ')}`, '');
    lines.push(
      `Consent to text: ${payload.consent.given ? 'yes' : 'no'}`,
      `Source: ${payload.meta.utm.source || '(none)'} / ${payload.meta.utm.campaign || '(none)'}`,
    );
    writeFileSync(`${base}.txt`, lines.join('\n'));
    console.log(`  dry run: saved reports/local-leads/${payload.ref}.txt`);
    return new Response('{}', { status: 200 });
  };
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === '/api/lead') {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const body = Buffer.concat(chunks);
    const headers = {};
    for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string') headers[k] = v;
    const request = new Request(url, {
      method: req.method,
      headers,
      body: req.method === 'GET' || req.method === 'HEAD' ? undefined : body,
    });
    const options = live
      ? { webhookUrl: live.webhookUrl, serviceWebhookUrl: live.serviceWebhookUrl || live.webhookUrl, webhookSecret: live.webhookKey, ip: req.socket.remoteAddress ?? '' }
      : { webhookUrl: 'http://dry-run.local/lead', serviceWebhookUrl: 'http://dry-run.local/service', webhookSecret: 'dry-run', fetchImpl: dryRunFetch(), ip: '127.0.0.1' };
    const out = await handleLead(request, options);
    res.writeHead(out.status, Object.fromEntries(out.headers));
    res.end(Buffer.from(await out.arrayBuffer()));
    return;
  }

  const hit = redirects.get(url.pathname);
  if (hit) {
    res.writeHead(hit.status, { Location: hit.to });
    res.end();
    return;
  }

  const file = fileFor(url.pathname);
  if (file) {
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
    res.end(readFileSync(file));
    return;
  }
  const notFound = join(DIST, '404.html');
  res.writeHead(404, { 'Content-Type': TYPES['.html'] });
  res.end(existsSync(notFound) ? readFileSync(notFound) : 'Not found');
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`\nLocal site:  http://127.0.0.1:${PORT}`);
  console.log(
    live
      ? `Forms: LIVE to ${new URL(live.webhookUrl).host} (local.config.json)`
      : 'Forms: DRY RUN, nothing is sent. Submissions are saved in reports/local-leads/',
  );
  console.log('Stop with Ctrl+C.\n');
});
