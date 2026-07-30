import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only activate on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    document.documentElement.classList.add('custom-cursor-active');

    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;
    let isHovering = false;
    let animId: number;

    function onMove(e: MouseEvent) {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const target = e.target as HTMLElement;
      const interactive = target.closest('a, button, [role="button"], input, select, textarea, [tabindex]');
      isHovering = !!interactive;
    }

    function animate() {
      if (!dotRef.current || !ringRef.current) return;

      // Dot snaps immediately
      dotRef.current.style.transform = `translate(${mouseX}px, ${mouseY}px)`;

      // Ring lags behind (spring-like)
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px)`;

      if (isHovering) {
        dotRef.current.style.opacity = '0.5';
        ringRef.current.style.width = '40px';
        ringRef.current.style.height = '40px';
        ringRef.current.style.borderColor = 'var(--color-clay)';
        ringRef.current.style.marginLeft = '-20px';
        ringRef.current.style.marginTop = '-20px';
      } else {
        dotRef.current.style.opacity = '1';
        ringRef.current.style.width = '28px';
        ringRef.current.style.height = '28px';
        ringRef.current.style.borderColor = 'var(--color-sage)';
        ringRef.current.style.marginLeft = '-14px';
        ringRef.current.style.marginTop = '-14px';
      }

      animId = requestAnimationFrame(animate);
    }

    window.addEventListener('mousemove', onMove);
    animId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(animId);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, []);

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[99999] pointer-events-none rounded-full"
        style={{
          width: '7px',
          height: '7px',
          backgroundColor: 'var(--color-forest)',
          marginLeft: '-3.5px',
          marginTop: '-3.5px',
          transition: 'opacity 0.2s ease',
          willChange: 'transform',
        }}
        aria-hidden="true"
      />
      {/* Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[99998] pointer-events-none rounded-full"
        style={{
          width: '28px',
          height: '28px',
          border: '1.5px solid var(--color-sage)',
          marginLeft: '-14px',
          marginTop: '-14px',
          transition: 'width 0.25s ease, height 0.25s ease, border-color 0.25s ease, margin 0.25s ease',
          willChange: 'transform',
        }}
        aria-hidden="true"
      />
    </>
  );
}
