import { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { FloatingNavbar } from './components/layout/FloatingNavbar';
import { Footer } from './components/layout/Footer';
import { OrganicWavesBackdrop } from './components/ui/OrganicWavesBackdrop';
import { AboutPage } from './pages/AboutPage';
import { BenefitsPage } from './pages/BenefitsPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { JoinStudyPage } from './pages/JoinStudyPage';
import { TeamPage } from './pages/TeamPage';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Ceylon Healthspan',
  '/about': 'About Us — Ceylon Healthspan',
  '/benefits': 'Benefits — Ceylon Healthspan',
  '/team': 'Team — Ceylon Healthspan',
  '/contact': 'Contact — Ceylon Healthspan',
  '/join': 'Join the Study — Ceylon Healthspan',
};

function RouteSynchronizer() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = ROUTE_TITLES[pathname] ?? 'Ceylon Healthspan';
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <RouteSynchronizer />
        <div className="relative flex min-h-[100dvh] w-full flex-col overflow-x-clip">
          <OrganicWavesBackdrop />
          <FloatingNavbar />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/benefits" element={<BenefitsPage />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/join" element={<JoinStudyPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
