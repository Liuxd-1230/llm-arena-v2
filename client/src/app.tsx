import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './shared/components/Layout';
import { WelcomePage } from './features/dimensions/WelcomePage';
import { DimensionPage } from './features/dimensions/DimensionPage';
import { CompareTable } from './features/results/CompareTable';
import { RadarChart } from './features/results/RadarChart';
import { EntriesPage } from './features/entries/EntriesPage';
import { ImportExport } from './features/settings/ImportExport';
import { ApiConfig } from './features/settings/ApiConfig';
import { JudgePanel } from './features/scoring/JudgePanel';
import { RevealModal } from './shared/components/RevealModal';
import { BlindTestStart } from './features/blind-test/BlindTestStart';
import { ApiRunner } from './features/runner/ApiRunner';

export default function App() {
  const [showReveal, setShowReveal] = useState(false);

  return (
    <BrowserRouter>
      <Layout
        headerRight={
          <div className="flex items-center gap-3">
            <ImportExport />
            <button
              onClick={() => setShowReveal(true)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors flex items-center gap-2"
            >
              <i className="ri-eye-line" />
              揭盲
            </button>
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/dim/:dimId" element={<DimensionPage />} />
          <Route path="/compare" element={<CompareTable />} />
          <Route path="/radar" element={<RadarChart />} />
          <Route path="/entries" element={<EntriesPage />} />
          <Route path="/judge" element={<JudgePanel />} />
          <Route path="/blind" element={<BlindTestStart />} />
          <Route path="/api-config" element={<ApiConfig />} />
          <Route path="/runner" element={<ApiRunner />} />
        </Routes>
        <RevealModal open={showReveal} onClose={() => setShowReveal(false)} />
      </Layout>
    </BrowserRouter>
  );
}
