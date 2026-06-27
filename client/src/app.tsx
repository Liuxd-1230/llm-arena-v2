import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './shared/components/Layout';
import { WelcomePage } from './features/dimensions/WelcomePage';
import { DimensionPage } from './features/dimensions/DimensionPage';
import { CompareTable } from './features/results/CompareTable';
import { RadarChart } from './features/results/RadarChart';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/dim/:dimId" element={<DimensionPage />} />
          <Route path="/compare" element={<CompareTable />} />
          <Route path="/radar" element={<RadarChart />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
