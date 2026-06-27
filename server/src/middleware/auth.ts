import { Request, Response, NextFunction } from 'express';

const API_TOKEN = process.env.API_TOKEN || 'dev-token-llm-arena';

export function auth(req: Request, res: Response, next: NextFunction): void {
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
