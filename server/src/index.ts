import express from 'express';
import cors from 'cors';
import { rateLimit } from './middleware/rateLimit.js';
import stateRoutes from './routes/state.js';
import llmRoutes from './routes/llm.js';
import modelsRoutes from './routes/models.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(rateLimit);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use(stateRoutes);
app.use(llmRoutes);
app.use(modelsRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
