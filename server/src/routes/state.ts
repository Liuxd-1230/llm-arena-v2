import { Router } from 'express';
import { auth } from '../middleware/auth';
import { readState, writeState } from '../storage';

const router = Router();

router.get('/api/state', auth, (req, res) => {
  const state = readState();
  res.json(state);
});

router.post('/api/state', auth, (req, res) => {
  writeState(req.body);
  res.json({ ok: true });
});

export default router;
