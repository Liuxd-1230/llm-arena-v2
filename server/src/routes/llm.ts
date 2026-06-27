import { Router } from 'express';
import { auth } from '../middleware/auth.js';

const router = Router();

router.post('/api/llm', auth, async (req, res) => {
  const { endpoint, api_key, model, messages, max_tokens, temperature, stream } = req.body;

  if (!endpoint || !api_key || !model) {
    res.status(400).json({ error: 'Missing endpoint, api_key, or model' });
    return;
  }

  // Build URL
  let url = endpoint;
  if (!url.endsWith('/chat/completions')) {
    url = url.replace(/\/v1\/?$/, '') + '/v1/chat/completions';
  }

  const payload = { model, messages, temperature: temperature ?? 0.7, max_tokens, stream: stream ?? false };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${api_key}`,
      },
      body: JSON.stringify(payload),
    });

    if (stream) {
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      const reader = response.body?.getReader();
      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          res.write(value);
        }
      }
      res.end();
    } else {
      const data = await response.json();
      res.json(data);
    }
  } catch (error: any) {
    res.status(502).json({ error: `LLM proxy error: ${error.message}` });
  }
});

export default router;
