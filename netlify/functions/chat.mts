import type { Config } from '@netlify/functions';
import { getStore } from '@netlify/blobs';
import { handleChat } from '../../src/lib/chat-handler.js';

declare const Netlify: { env: { get(name: string): string | undefined } };

/**
 * POST /api/chat. All the logic lives in src/lib/chat-handler.js so the build
 * gate can test it. This file only supplies the environment.
 *
 * Environment variables (Netlify > Project configuration > Environment variables):
 *   N8N_CHAT_WEBHOOK_URL     the production webhook URL of "BIG - RAG Chat"
 *   N8N_CHAT_WEBHOOK_SECRET  the shared secret that workflow checks in X-Chat-Secret
 */
export default async (req: Request) =>
  handleChat(req, {
    webhookUrl: Netlify.env.get('N8N_CHAT_WEBHOOK_URL'),
    webhookSecret: Netlify.env.get('N8N_CHAT_WEBHOOK_SECRET'),
    store: getStore('big-chat'),
  });

export const config: Config = {
  path: '/api/chat',
  // Code based rate limit: 20 messages a minute per visitor.
  rateLimit: { windowLimit: 20, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
