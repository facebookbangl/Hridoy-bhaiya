import type { IncomingMessage, ServerResponse } from 'http';
import { DEFAULT_AI_KNOWLEDGE_BASE } from '../src/data/aiKnowledgeBase';

export default function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'GET') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ success: false, error: 'Method Not Allowed' }));
    return;
  }

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify({ success: true, knowledgeBase: DEFAULT_AI_KNOWLEDGE_BASE }));
}
