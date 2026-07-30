import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Route = '/' | '/dashboard' | '/design-system';

interface DemoNavProps {
  currentRoute: Route;
  onNavigate: (route: Route) => void;
}

const routes: { label: string; path: Route }[] = [
  { label: 'Marketing Site', path: '/' },
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Design System', path: '/design-system' },
];

export function DemoNav({ currentRoute, onNavigate }: DemoNavProps) {
  const [hovered, setHovered] = useState<Route | null>(null);
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[9980]">
      {/* Badge */}
      <div className="flex flex-col items-center gap-1.5">
        <motion.div
          className="flex items-center gap-0.5 rounded-full shadow-lg overflow-hidden"
          style={{
            backgroundColor: 'var(--color-surface)',
            border: '1px solid var(--color-sand)',
            boxShadow: '0 8px 32px -8px rgba(36,40,33,0.18)',
          }}
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {routes.map((route, i) => {
            const isActive = currentRoute === route.path;
            const isHovered = hovered === route.path;
            return (
              <button
                key={route.path}
                onClick={() => onNavigate(route.path)}
                onMouseEnter={() => setHovered(route.path)}
                onMouseLeave={() => setHovered(null)}
                className="relative px-4 py-2.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 whitespace-nowrap"
                style={{
                  color: isActive ? 'white' : isHovered ? 'var(--color-forest)' : 'var(--color-ink-muted)',
                  fontFamily: 'var(--font-sans)',
                  borderRadius: i === 0 ? '999px 0 0 999px' : i === routes.length - 1 ? '0 999px 999px 0' : '0',
                }}
                aria-current={isActive ? 'page' : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0"
                    style={{ backgroundColor: 'var(--color-forest)', borderRadius: 'inherit' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                  />
                )}
                <span className="relative z-10">{route.label}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Disclaimer badge */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              className="text-[10px] px-3 py-1.5 rounded-full text-center"
              style={{
                backgroundColor: 'var(--color-clay-light)',
                color: 'var(--color-ink-muted)',
                fontFamily: 'var(--font-sans)',
              }}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
            >
              Concept Redesign · Unofficial Case Study · Not affiliated with Dots.eco
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setExpanded(v => !v)}
          className="text-[9px] uppercase tracking-widest opacity-40 hover:opacity-70 transition-opacity focus:outline-none"
          style={{ color: 'var(--color-ink)', fontFamily: 'var(--font-sans)' }}
          aria-label="Toggle disclaimer"
        >
          {expanded ? 'hide info' : 'demo nav'}
        </button>
      </div>
    </div>
  );
}
