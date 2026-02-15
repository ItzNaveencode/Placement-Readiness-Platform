import { Routes, Route } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { DashboardLayout } from './layouts/DashboardLayout';
import { Dashboard } from './pages/Dashboard';
import { PlaceholderPage } from './pages/PlaceholderPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/practice" element={<PlaceholderPage title="Practice Area" />} />
        <Route path="/assessments" element={<PlaceholderPage title="Assessments" />} />
        <Route path="/resources" element={<PlaceholderPage title="Learning Resources" />} />
        <Route path="/profile" element={<PlaceholderPage title="User Profile" />} />
      </Route>
    </Routes>
  );
}

export default App;
