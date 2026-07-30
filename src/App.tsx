import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import { LoadingScreen } from './components/LoadingScreen';
import { DemoNav } from './components/DemoNav';
import { CustomCursor } from './components/CustomCursor';
import { ProcessModeToggle } from './components/ProcessMode';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { DesignSystemPage } from './pages/DesignSystemPage';

type Route = '/' | '/dashboard' | '/design-system';

function App() {
  const [loading, setLoading] = useState(true);
  const [route, setRoute] = useState<Route>('/');
  const [processModeActive, setProcessModeActive] = useState(false);

  if (loading) {
    return <LoadingScreen onComplete={() => setLoading(false)} />;
  }

  return (
    <>
      <CustomCursor />
      <DemoNav currentRoute={route} onNavigate={setRoute} />
      <ProcessModeToggle isActive={processModeActive} onToggle={() => setProcessModeActive(v => !v)} />

      <AnimatePresence mode="wait">
        <motion.div
          key={route}
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.985 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {route === '/' && (
            <>
              {/* Navbar lives inside LandingPage */}
              <LandingPage processModeActive={processModeActive} />
            </>
          )}
          {route === '/dashboard' && (
            <DashboardPage processModeActive={processModeActive} />
          )}
          {route === '/design-system' && (
            <DesignSystemPage processModeActive={processModeActive} />
          )}
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export default App;
