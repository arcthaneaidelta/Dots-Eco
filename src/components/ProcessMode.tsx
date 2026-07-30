import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface ProcessModeProps {
  isActive: boolean;
  noteId: string;
  title: string;
  description: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  index: number;
}

export function ProcessPin({ isActive, noteId, title, description, position = 'bottom', index }: ProcessModeProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isActive) setOpen(false);
  }, [isActive]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!isActive) return null;

  const tooltipPositionClass = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-3',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-3',
    left: 'right-full top-1/2 -translate-y-1/2 mr-3',
    right: 'left-full top-1/2 -translate-y-1/2 ml-3',
  }[position];

  return (
    <div ref={ref} className="relative inline-flex items-center justify-center z-50">
      <motion.button
        id={noteId}
        onClick={() => setOpen(v => !v)}
        aria-label={`Design note: ${title}`}
        className="relative w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shadow-lg transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2"
        style={{
          backgroundColor: 'var(--color-clay)',
          color: 'white',
          fontFamily: 'var(--font-sans)',
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: index * 0.08, type: 'spring', stiffness: 300, damping: 20 }}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.95 }}
      >
        {index}
        {/* Pulsing ring */}
        <span
          className="absolute inset-0 rounded-full animate-ping"
          style={{ backgroundColor: 'var(--color-clay)', opacity: 0.3, animationDuration: '2s' }}
        />
      </motion.button>

      {open && (
        <motion.div
          className={`absolute ${tooltipPositionClass} w-72 z-[9998]`}
          initial={{ opacity: 0, scale: 0.92, y: position === 'top' ? 8 : position === 'bottom' ? -8 : 0 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="rounded-2xl p-4 shadow-xl border text-left"
            style={{
              backgroundColor: 'var(--color-forest)',
              borderColor: 'rgba(124,148,115,0.3)',
            }}
          >
            <div className="flex items-start gap-2 mb-2">
              <span
                className="mt-0.5 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: 'var(--color-clay)', color: 'white' }}
              >
                Design Note
              </span>
            </div>
            <h4 className="text-sm font-semibold mb-1.5 leading-snug" style={{ color: 'white', fontFamily: 'var(--font-serif)' }}>
              {title}
            </h4>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--color-sage-light)' }}>
              {description}
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// The floating toggle button
interface ProcessModeToggleProps {
  isActive: boolean;
  onToggle: () => void;
}

export function ProcessModeToggle({ isActive, onToggle }: ProcessModeToggleProps) {
  return (
    <motion.button
      onClick={onToggle}
      className="fixed bottom-6 right-6 z-[9990] flex items-center gap-2.5 px-4 py-3 rounded-full shadow-2xl transition-all focus:outline-none focus-visible:ring-2"
      style={{
        backgroundColor: isActive ? 'var(--color-clay)' : 'var(--color-forest)',
        color: 'white',
        fontFamily: 'var(--font-sans)',
        boxShadow: '0 20px 60px -15px rgba(36,40,33,0.4)',
      }}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.97 }}
      aria-label={isActive ? 'Hide design notes' : 'View design notes'}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Dot-tail icon */}
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="6" r="3" fill="currentColor" opacity={isActive ? 1 : 0.85} />
        <path d="M8 9 L8 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity={isActive ? 1 : 0.7} />
        <circle cx="8" cy="15" r="1.5" fill="currentColor" opacity={isActive ? 1 : 0.5} />
      </svg>
      <span className="text-xs font-semibold tracking-wide whitespace-nowrap">
        {isActive ? 'Hide Notes' : 'View Design Notes'}
      </span>
    </motion.button>
  );
}
