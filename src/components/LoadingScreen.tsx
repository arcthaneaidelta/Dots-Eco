import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const progressRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<'dots' | 'tree' | 'wave' | 'leaf' | 'done'>('dots');
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Count up 0→100 over ~3 seconds
    let start = 0;
    const total = 3000;
    const interval = 30;
    const steps = total / interval;
    const inc = 100 / steps;
    const timer = setInterval(() => {
      start += inc;
      setCount(Math.min(Math.round(start), 100));
      if (start >= 100) clearInterval(timer);
    }, interval);

    // Phase sequence
    const t1 = setTimeout(() => setPhase('tree'), 900);
    const t2 = setTimeout(() => setPhase('wave'), 1700);
    const t3 = setTimeout(() => setPhase('leaf'), 2500);
    const t4 = setTimeout(() => {
      setPhase('done');
      setVisible(false);
      setTimeout(onComplete, 700);
    }, 3400);

    return () => {
      clearInterval(timer);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  const dots = [
    { cx: 50, cy: 50, delay: 0 },
    { cx: 34, cy: 42, delay: 0.12 },
    { cx: 66, cy: 42, delay: 0.18 },
    { cx: 28, cy: 58, delay: 0.24 },
    { cx: 72, cy: 58, delay: 0.30 },
    { cx: 40, cy: 68, delay: 0.36 },
    { cx: 60, cy: 68, delay: 0.42 },
    { cx: 50, cy: 76, delay: 0.48 },
  ];

  const treePath = "M50 28 L38 48 L44 48 L36 64 L43 64 L34 80 L66 80 L57 64 L64 64 L56 48 L62 48 Z";
  const wavePath = "M20 55 Q28 42, 36 55 Q44 68, 52 55 Q60 42, 68 55 Q76 68, 84 55";
  const leafPath = "M50 28 Q68 30, 72 50 Q76 68, 50 78 Q24 68, 28 50 Q32 30, 50 28 Z M50 28 Q50 53, 50 78";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ backgroundColor: 'var(--color-bg-base)' }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* SVG Animation Area */}
          <div className="relative w-36 h-36 mb-10">
            <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
              {/* Background dots — always showing */}
              {dots.map((dot, i) => (
                <motion.circle
                  key={i}
                  cx={dot.cx}
                  cy={dot.cy}
                  r={phase === 'dots' ? 3.5 : 1.5}
                  fill="var(--color-sage)"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: phase === 'done' ? 0 : [0, 0.8, 0.5],
                    scale: phase === 'done' ? 0 : 1,
                    cy: [dot.cy, dot.cy - 3, dot.cy],
                  }}
                  transition={{
                    opacity: { delay: dot.delay, duration: 0.5 },
                    scale: { delay: dot.delay, duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                    cy: { delay: dot.delay + 0.5, duration: 3, repeat: Infinity, ease: 'easeInOut' }
                  }}
                />
              ))}

              {/* Tree Shape */}
              <AnimatePresence>
                {phase === 'tree' && (
                  <motion.path
                    d={treePath}
                    fill="none"
                    stroke="var(--color-forest)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ opacity: 0, pathLength: 0 }}
                    animate={{ opacity: 1, pathLength: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </AnimatePresence>

              {/* Wave Shape */}
              <AnimatePresence>
                {phase === 'wave' && (
                  <motion.path
                    d={wavePath}
                    fill="none"
                    stroke="var(--color-ocean)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={{ opacity: 0, pathLength: 0 }}
                    animate={{ opacity: 1, pathLength: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </AnimatePresence>

              {/* Leaf Shape */}
              <AnimatePresence>
                {phase === 'leaf' && (
                  <motion.path
                    d={leafPath}
                    fill="none"
                    stroke="var(--color-sage)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ opacity: 0, pathLength: 0 }}
                    animate={{ opacity: 1, pathLength: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </AnimatePresence>
            </svg>
          </div>

          {/* Wordmark */}
          <motion.div
            className="mb-8 text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <span
              className="text-2xl tracking-tight"
              style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-forest)', fontWeight: 600 }}
            >
              dots<span style={{ color: 'var(--color-sage)' }}>.</span>eco
            </span>
          </motion.div>

          {/* Progress bar + counter */}
          <motion.div
            className="w-56 space-y-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div
              className="w-full h-[2px] rounded-full overflow-hidden"
              style={{ backgroundColor: 'var(--color-sand)' }}
            >
              <div
                ref={progressRef}
                className="h-full rounded-full transition-all duration-100 ease-linear"
                style={{ width: `${count}%`, backgroundColor: 'var(--color-clay)' }}
              />
            </div>
            <div
              className="text-right text-xs tabular-nums"
              style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink-muted)' }}
            >
              {count}%
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
