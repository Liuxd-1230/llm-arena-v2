import { Request, Response, NextFunction } from 'express';

const API_TOKEN = process.env.API_TOKEN || 'dev-token-llm-arena';

export function auth(req: Request, res: Response, next: NextFunction): void {
  // Skip auth for localhost (local development)
  const ip = req.ip || req.socket.remoteAddress || '';
  if (ip === '127.0.0.1' || ip === '::1' || ip === '::ffff:127.0.0.1' || ip === 'localhost') {
    next();
    return;
  }

  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith('Bearer ')) {
    const token = authHeader.slice(7);
    if (token === API_TOKEN) {
      next();
      return;
    }
  }
  res.status(401).json({ error: 'Unauthorized' });
}
