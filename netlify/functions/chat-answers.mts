import type { Config } from '@netlify/functions';
import { getStore } from '@netlify/blobs';
import { handleChatAnswers } from '../../src/lib/chat-answers-handler.js';

/**
 * GET /api/chat-answers. Recovers answers that were generated while the
 * visitor navigated away. The store holds one blob per chat session.
 */
export default async (req: Request) => handleChatAnswers(req, { store: getStore('big-chat') });

export const config: Config = {
  path: '/api/chat-answers',
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
