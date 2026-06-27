import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './shared/components/Layout';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <div className="text-center py-20">
          <h1 className="text-4xl font-bold mb-4">LLM Arena v2</h1>
          <p className="text-gray-400">大模型能力盲测评估平台</p>
        </div>
      </Layout>
    </BrowserRouter>
  );
}
