import { Routes, Route } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { DashboardLayout } from './layouts/DashboardLayout';
import { Dashboard } from './pages/Dashboard';
import { PlaceholderPage } from './pages/PlaceholderPage';
import { Analyzer } from './pages/Analyzer';
import { Results } from './pages/Results';
import { History } from './pages/History';
import { TestChecklist } from './pages/TestChecklist';
import { Ship } from './pages/Ship';
import { Proof } from './pages/Proof';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/practice" element={<PlaceholderPage title="Practice Area" />} />
        <Route path="/assessments" element={<Analyzer />} />
        <Route path="/results/:id" element={<Results />} />
        <Route path="/results" element={<Results />} />
        <Route path="/resources" element={<History />} />
        <Route path="/profile" element={<PlaceholderPage title="User Profile" />} />
        <Route path="/prp/07-test" element={<TestChecklist />} />
        <Route path="/prp/08-ship" element={<Ship />} />
        <Route path="/prp/proof" element={<Proof />} />
      </Route>
    </Routes>
  );
}

export default App;
