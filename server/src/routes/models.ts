import { Router } from 'express';
import { auth } from '../middleware/auth.js';

const router = Router();

router.post('/api/models', auth, async (req, res) => {
  const { endpoint, api_key } = req.body;

  if (!endpoint || !api_key) {
    res.status(400).json({ error: 'Missing endpoint or api_key' });
    return;
  }

  let url = endpoint;
  if (!url.endsWith('/models')) {
    url = url.replace(/\/v1\/?$/, '') + '/v1/models';
  }

  try {
    const response = await fetch(url, {
      headers: { 'Authorization': `Bearer ${api_key}` },
    });
    const data = await response.json();
    const models = (data.data || []).map((m: any) => m.id).sort();
    res.json({ models });
  } catch (error: any) {
    res.status(502).json({ error: `Failed to fetch models: ${error.message}` });
  }
});

export default router;
