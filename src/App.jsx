import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { CasePage } from './pages/CasePage';
import { AboutPage } from './pages/AboutPage';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useSmoothScroll } from './hooks/useSmoothScroll';

export function App() {
  const location = useLocation();
  const reducedMotion = useReducedMotion();

  useSmoothScroll(reducedMotion, location.pathname);

  return (
    <Routes>
      <Route path="/" element={<HomePage reducedMotion={reducedMotion} />} />
      <Route path="/bullsbet" element={<CasePage slug="bullsbet" reducedMotion={reducedMotion} />} />
      <Route path="/jogao" element={<CasePage slug="jogao" reducedMotion={reducedMotion} />} />
      <Route path="/metropax-moleskine" element={<CasePage slug="metropax-moleskine" reducedMotion={reducedMotion} />} />
      <Route path="/metropax-wallpaper" element={<CasePage slug="metropax-wallpaper" reducedMotion={reducedMotion} />} />
      <Route path="/sobre-mim" element={<AboutPage reducedMotion={reducedMotion} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
