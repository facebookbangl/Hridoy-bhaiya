import type { IncomingMessage, ServerResponse } from 'http';
import { generateAssistantReply } from '../lib/geminiAssistant';

interface RateBucket {
  timestamps: number[];
}

const ipRateBuckets = new Map<string, RateBucket>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60_000;
  const maxPerWindow = 20;
  const bucket = ipRateBuckets.get(ip) || { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((t) => now - t < windowMs);
  if (bucket.timestamps.length >= maxPerWindow) {
    ipRateBuckets.set(ip, bucket);
    return true;
  }
  bucket.timestamps.push(now);
  ipRateBuckets.set(ip, bucket);
  return false;
}

function getClientIp(req: IncomingMessage): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string') return forwarded.split(',')[0].trim();
  if (Array.isArray(forwarded) && forwarded.length > 0) return String(forwarded[0]).trim();
  return req.socket?.remoteAddress || '127.0.0.1';
}

async function parseJsonBody(req: IncomingMessage & { body?: any }): Promise<any> {
  if (req.body && typeof req.body === 'object') return req.body;
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += String(chunk);
      if (raw.length > 100_000) raw = raw.slice(0, 100_000);
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        resolve({});
      }
    });
    req.on('error', () => resolve({}));
  });
}

function sendJson(res: ServerResponse, statusCode: number, payload: unknown) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

export default async function handler(req: IncomingMessage & { body?: any }, res: ServerResponse) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { success: false, error: 'Method Not Allowed' });
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return sendJson(res, 429, {
      success: false,
      code: 'RATE_LIMIT_EXCEEDED',
      error: 'অনেকগুলো প্রশ্ন একসাথে পাঠানো হয়েছে। অনুগ্রহ করে ১ মিনিট পর আবার চেষ্টা করুন।',
    });
  }

  const body = await parseJsonBody(req);
  const result = await generateAssistantReply({
    message: body?.message,
    history: body?.history,
    knowledgeBase: body?.knowledgeBase,
    siteContext: body?.siteContext,
  });

  return sendJson(res, result.status, result);
}
