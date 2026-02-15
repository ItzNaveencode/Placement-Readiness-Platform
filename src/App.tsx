import { Routes, Route } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { DashboardLayout } from './layouts/DashboardLayout';
import { Dashboard } from './pages/Dashboard';
import { PlaceholderPage } from './pages/PlaceholderPage';
import { Analyzer } from './pages/Analyzer';
import { Results } from './pages/Results';
import { History } from './pages/History';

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
      </Route>
    </Routes>
  );
}

export default App;
