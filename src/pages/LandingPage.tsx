import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeroCanvas } from '../components/HeroCanvas';
import { ProcessPin } from '../components/ProcessMode';
import { DESIGN_NOTES } from '../data/mockData';

interface LandingPageProps {
  processModeActive: boolean;
}

// Reusable scroll reveal hook
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); obs.disconnect(); }
    }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// Animated counter
function CountUp({ end, suffix = '' }: { end: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const { ref, inView } = useInView(0.3);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = 16;
    const steps = duration / step;
    const inc = end / steps;
    const timer = setInterval(() => {
      start += inc;
      if (start >= end) { setVal(end); clearInterval(timer); }
      else setVal(Math.floor(start));
    }, step);
    return () => clearInterval(timer);
  }, [inView, end]);
  return (
    <span ref={ref} className="tabular-nums">
      {val.toLocaleString()}{suffix}
    </span>
  );
}

// Navbar
function Navbar({ processModeActive }: { processModeActive: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <motion.header
      className="fixed top-14 left-0 right-0 z-40 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(250,247,241,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        boxShadow: scrolled ? '0 4px 24px -8px rgba(36,40,33,0.1)' : 'none',
        borderBottom: scrolled ? '1px solid var(--color-sand)' : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group" aria-label="dots.eco home">
          <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--color-forest)' }}>
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: 'var(--color-sage-light)' }} />
          </div>
          <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: '1.15rem', color: 'var(--color-forest)' }}>
            dots<span style={{ color: 'var(--color-sage)' }}>.</span>eco
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          <div className="flex items-center gap-1">
            {['Impact', 'Solutions', 'About'].map(link => (
              <a
                key={link}
                href="#"
                className="px-3 py-1.5 rounded-full text-sm font-medium transition-colors hover:bg-sage-light focus:outline-none focus-visible:ring-2"
                style={{
                  color: 'var(--color-ink-muted)',
                  fontFamily: 'var(--font-sans)',
                }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--color-sage-light)')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                {link}
              </a>
            ))}
          </div>
          <div className="relative">
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2"
              style={{
                backgroundColor: 'var(--color-forest)',
                color: 'white',
                fontFamily: 'var(--font-sans)',
              }}
            >
              Get Started
            </a>
            {processModeActive && (
              <span className="absolute -top-3 -right-3">
                <ProcessPin
                  isActive={processModeActive}
                  noteId={DESIGN_NOTES.nav.id}
                  title={DESIGN_NOTES.nav.title}
                  description={DESIGN_NOTES.nav.description}
                  position="bottom"
                  index={1}
                />
              </span>
            )}
          </div>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg focus:outline-none focus-visible:ring-2"
          onClick={() => setMobileOpen(v => !v)}
          aria-label="Toggle mobile menu"
          aria-expanded={mobileOpen}
        >
          <div className="w-5 flex flex-col gap-1.5">
            <span className={`block h-0.5 rounded transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} style={{ backgroundColor: 'var(--color-ink)' }} />
            <span className={`block h-0.5 rounded transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} style={{ backgroundColor: 'var(--color-ink)' }} />
            <span className={`block h-0.5 rounded transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} style={{ backgroundColor: 'var(--color-ink)' }} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="md:hidden fixed inset-0 z-50 flex flex-col items-center justify-center"
            style={{ backgroundColor: 'var(--color-forest)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button
              className="absolute top-6 right-6 p-2 text-white focus:outline-none"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M4 4l12 12M16 4L4 16" stroke="white" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
            <nav className="flex flex-col items-center gap-8">
              {['Impact', 'Solutions', 'About'].map((link, i) => (
                <motion.a
                  key={link}
                  href="#"
                  onClick={() => setMobileOpen(false)}
                  className="text-3xl font-medium"
                  style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-sage-light)' }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  {link}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-4 px-8 py-3 rounded-full text-base font-semibold"
                style={{ backgroundColor: 'var(--color-clay)', color: 'white' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Get Started
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

// Trust Marquee
function TrustMarquee({ processModeActive }: { processModeActive: boolean }) {
  const brands = ['Tripadvisor', 'Rovio', 'Playtika', 'Unity', 'Scopely', 'Duolingo', 'Kahoot', 'Calm', 'Headspace', 'Fender'];
  const doubled = [...brands, ...brands];

  return (
    <section className="py-12 overflow-hidden relative" style={{ backgroundColor: 'var(--color-bg-alt)' }}>
      <div className="max-w-7xl mx-auto px-6 mb-6 flex items-center justify-between">
        <p className="text-sm font-medium uppercase tracking-widest" style={{ color: 'var(--color-ink-muted)' }}>
          Trusted by 4M+ impact makers worldwide
        </p>
        {processModeActive && (
          <ProcessPin
            isActive={processModeActive}
            noteId={DESIGN_NOTES.trustBar.id}
            title={DESIGN_NOTES.trustBar.title}
            description={DESIGN_NOTES.trustBar.description}
            position="bottom"
            index={3}
          />
        )}
      </div>
      <div className="flex" style={{ animation: 'marquee 35s linear infinite' }}>
        {doubled.map((brand, i) => (
          <div
            key={i}
            className="flex-shrink-0 mx-8 text-lg font-semibold whitespace-nowrap"
            style={{
              fontFamily: 'var(--font-sans)',
              color: 'var(--color-ink-muted)',
              opacity: 0.55,
              letterSpacing: '-0.02em',
            }}
          >
            {brand}
          </div>
        ))}
      </div>
    </section>
  );
}

// How It Works
function HowItWorks({ processModeActive }: { processModeActive: boolean }) {
  const { ref, inView } = useInView();
  const steps = [
    {
      icon: (
        <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
          <circle cx="24" cy="24" r="20" stroke="var(--color-sage)" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="6" fill="var(--color-sage)" />
          <circle cx="12" cy="14" r="3" fill="var(--color-sage-light)" />
          <circle cx="36" cy="14" r="3" fill="var(--color-sage-light)" />
          <circle cx="36" cy="36" r="3" fill="var(--color-sage-light)" />
          <circle cx="12" cy="36" r="3" fill="var(--color-sage-light)" />
          <line x1="14" y1="15" x2="20" y2="21" stroke="var(--color-sage)" strokeWidth="1" strokeLinecap="round" />
          <line x1="34" y1="15" x2="28" y2="21" stroke="var(--color-sage)" strokeWidth="1" strokeLinecap="round" />
        </svg>
      ),
      step: '01',
      title: 'Engage',
      desc: 'A game milestone, a hotel review, an event check-in. Normal everyday actions inside your product or platform.',
    },
    {
      icon: (
        <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
          <path d="M24 8 L18 22 L24 20 L30 22 Z" fill="var(--color-forest)" />
          <path d="M18 28 L12 40 L24 36 L36 40 L30 28 L24 26 Z" fill="var(--color-sage)" opacity="0.7" />
          <rect x="22" y="34" width="4" height="8" fill="var(--color-forest)" />
        </svg>
      ),
      step: '02',
      title: 'Impact',
      desc: 'Dots.eco converts that action into a real-world sponsored environmental act — tree, coral reef, habitat acre.',
    },
    {
      icon: (
        <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
          <rect x="10" y="14" width="28" height="22" rx="4" stroke="var(--color-clay)" strokeWidth="1.5" fill="var(--color-clay-light)" />
          <circle cx="24" cy="25" r="5" fill="var(--color-clay)" />
          <path d="M21 25 L23 27 L27 23" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M16 8 L24 14 L32 8" stroke="var(--color-clay)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      step: '03',
      title: 'Celebrate',
      desc: 'The user receives a personalized, verifiable digital certificate — shareable, trackable, beautifully theirs.',
    },
  ];

  return (
    <section className="py-24 px-6" style={{ backgroundColor: 'var(--color-bg-base)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--color-sage)' }}>
            How It Works
          </p>
          {processModeActive && (
            <ProcessPin
              isActive={processModeActive}
              noteId={DESIGN_NOTES.howItWorks.id}
              title={DESIGN_NOTES.howItWorks.title}
              description={DESIGN_NOTES.howItWorks.description}
              position="left"
              index={4}
            />
          )}
        </div>
        <h2 className="mb-16 max-w-lg" style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 3.5vw, 3rem)', color: 'var(--color-ink)', lineHeight: 1.15 }}>
          From casual action to certified impact
        </h2>
        <div ref={ref} className="grid md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              className="rounded-3xl p-8 flex flex-col gap-4 border"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-sand)',
                boxShadow: '0 20px 60px -15px rgba(36,40,33,0.07)',
              }}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, boxShadow: '0 28px 80px -15px rgba(36,40,33,0.14)' }}
            >
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ backgroundColor: 'var(--color-bg-alt)' }}>
                {step.icon}
              </div>
              <div>
                <span className="text-xs font-bold tracking-widest uppercase" style={{ color: 'var(--color-sage)' }}>{step.step}</span>
                <h3 className="text-xl font-semibold mt-1" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink)' }}>{step.title}</h3>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-ink-muted)' }}>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Impact Counters
function ImpactCounters() {
  const { ref, inView } = useInView(0.2);
  const stats = [
    { label: 'Trees Planted', value: 1489102, suffix: '', color: 'var(--color-forest)' },
    { label: 'Ocean Plastic Removed', value: 842501, suffix: ' lbs', color: 'var(--color-ocean)' },
    { label: 'Sea Turtles Guided', value: 64102, suffix: '', color: 'var(--color-clay)' },
    { label: 'Habitat Acres Protected', value: 98200, suffix: '', color: 'var(--color-sage)' },
    { label: 'Impact Makers', value: 4100000, suffix: '+', color: 'var(--color-gold)' },
  ];

  return (
    <section className="py-24 px-6" style={{ backgroundColor: 'var(--color-forest)' }}>
      <div className="max-w-7xl mx-auto">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--color-sage-light)', opacity: 0.7 }}>
          Global Impact, Verified
        </p>
        <h2 className="mb-16 max-w-md" style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.8rem,3vw,2.5rem)', color: 'white', lineHeight: 1.15 }}>
          Every number is a real action in the real world
        </h2>
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="flex flex-col gap-2"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="text-3xl md:text-4xl font-bold"
                style={{ fontFamily: 'var(--font-serif)', color: stat.color }}
              >
                {inView ? <CountUp end={stat.value} suffix={stat.suffix} /> : '0'}
              </div>
              <div className="text-xs font-medium" style={{ color: 'var(--color-sage-light)', opacity: 0.75 }}>{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonials
function Testimonials() {
  const [active, setActive] = useState(0);
  const testimonials = [
    {
      quote: "We launched the Dots.eco integration inside our game and within 60 days had planted 200,000 trees through routine player actions. Our users loved it. Churn dropped 14%.",
      name: "Jamie K.",
      role: "Head of Growth, Mobile Games Studio",
      initials: "JK",
    },
    {
      quote: "The certificate feature changed how our travelers felt about leaving a review. It turned a transactional request into a meaningful moment. Engagement is up across the board.",
      name: "Priya M.",
      role: "VP Product, Travel Experience Platform",
      initials: "PM",
    },
    {
      quote: "What convinced us was the transparency. You can trace every sponsored action to a verified field report. As a B Corp ourselves, that kind of accountability isn't optional — it's mandatory.",
      name: "Daniel F.",
      role: "Sustainability Lead, Consumer App Group",
      initials: "DF",
    },
    {
      quote: "We went from zero environmental narrative to a fully documented impact story in under three weeks. The team at Dots.eco made the integration genuinely painless.",
      name: "Sara L.",
      role: "Director of Partnerships, Edtech Platform",
      initials: "SL",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => setActive(v => (v + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="py-24 px-6 overflow-hidden" style={{ backgroundColor: 'var(--color-bg-alt)' }}>
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-xs font-semibold uppercase tracking-widest mb-12" style={{ color: 'var(--color-sage)' }}>What Partners Say</p>
        <div className="relative min-h-[220px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="absolute inset-0 flex flex-col items-center justify-center px-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <p
                className="text-xl md:text-2xl mb-8 leading-relaxed"
                style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink)', fontStyle: 'italic' }}
              >
                "{testimonials[active].quote}"
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{ backgroundColor: 'var(--color-sage-light)', color: 'var(--color-forest)' }}
                >
                  {testimonials[active].initials}
                </div>
                <div className="text-left">
                  <div className="text-sm font-semibold" style={{ color: 'var(--color-ink)' }}>{testimonials[active].name}</div>
                  <div className="text-xs" style={{ color: 'var(--color-ink-muted)' }}>{testimonials[active].role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Testimonial ${i + 1}`}
              className="w-2 h-2 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2"
              style={{
                backgroundColor: i === active ? 'var(--color-forest)' : 'var(--color-sand)',
                width: i === active ? '20px' : '8px',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// Certificate Flip Card
function CertificateCard({ processModeActive }: { processModeActive: boolean }) {
  const [flipped, setFlipped] = useState(false);
  const { ref, inView } = useInView(0.2);

  return (
    <section className="py-24 px-6" style={{ backgroundColor: 'var(--color-bg-base)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left copy */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-sage)' }}>Proof of Impact</p>
            <h2 className="mb-6" style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem,3.5vw,3rem)', color: 'var(--color-ink)', lineHeight: 1.15 }}>
              Every action earns a certificate of doing
            </h2>
            <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--color-ink-muted)' }}>
              AI-satellite verified, GPS-tagged, and personally issued — your certificate is proof that something real changed in the world because of you. Flip the card to see the details.
            </p>
            <div className="flex items-center gap-3">
              <ProcessPin
                isActive={processModeActive}
                noteId={DESIGN_NOTES.certificate.id}
                title={DESIGN_NOTES.certificate.title}
                description={DESIGN_NOTES.certificate.description}
                position="right"
                index={5}
              />
              <button
                onClick={() => setFlipped(v => !v)}
                className="px-6 py-3 rounded-full text-sm font-semibold transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2"
                style={{ backgroundColor: 'var(--color-forest)', color: 'white' }}
              >
                {flipped ? 'Flip Back' : 'See Your Certificate'}
              </button>
            </div>
          </div>

          {/* Flip card */}
          <motion.div
            ref={ref}
            className="perspective-1000 cursor-pointer h-72"
            onClick={() => setFlipped(v => !v)}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="relative w-full h-full preserve-3d"
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Front */}
              <div
                className="absolute inset-0 backface-hidden rounded-3xl p-8 flex flex-col items-center justify-center gap-4 border"
                style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-sand)', boxShadow: '0 24px 80px -20px rgba(36,40,33,0.12)' }}
              >
                <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--color-forest)' }}>
                  <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10"><circle cx="24" cy="24" r="14" stroke="var(--color-sage-light)" strokeWidth="1.5" /><circle cx="24" cy="24" r="5" fill="var(--color-sage-light)" /><circle cx="12" cy="14" r="3" fill="var(--color-sage)" /><circle cx="36" cy="14" r="3" fill="var(--color-sage)" /><circle cx="36" cy="36" r="3" fill="var(--color-sage)" /><circle cx="12" cy="36" r="3" fill="var(--color-sage)" /></svg>
                </div>
                <h3 className="text-xl font-semibold" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink)' }}>Your Impact Certificate</h3>
                <p className="text-xs" style={{ color: 'var(--color-ink-muted)' }}>Click to reveal your impact</p>
                <div className="absolute bottom-4 right-4">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M8 3l5 5-5 5" stroke="var(--color-sand)" strokeWidth="1.5" strokeLinecap="round" /></svg>
                </div>
              </div>

              {/* Back */}
              <div
                className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl p-8 flex flex-col gap-4 border"
                style={{ backgroundColor: 'var(--color-forest)', borderColor: 'transparent' }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--color-sage-light)', opacity: 0.7 }}>Certificate of Impact</p>
                    <h3 className="text-lg font-semibold mt-1" style={{ fontFamily: 'var(--font-serif)', color: 'white' }}>1 Mangrove Tree Planted</h3>
                  </div>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--color-sage)' }}>
                    <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4"><path d="M4 11L8 15L16 7" stroke="white" strokeWidth="2" strokeLinecap="round" /></svg>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 flex-1">
                  {[
                    { label: 'Location', value: 'Kilifi, Kenya' },
                    { label: 'Species', value: 'Rhizophora mucronata' },
                    { label: 'Verified via', value: 'AI Satellite' },
                    { label: 'Date', value: 'Jul 30, 2026' },
                  ].map(item => (
                    <div key={item.label}>
                      <p className="text-[10px] font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--color-sage-light)', opacity: 0.6 }}>{item.label}</p>
                      <p className="text-sm font-medium" style={{ color: 'white' }}>{item.value}</p>
                    </div>
                  ))}
                </div>
                {/* Mini sparkline */}
                <div>
                  <p className="text-[10px] mb-1 font-semibold uppercase tracking-wider" style={{ color: 'var(--color-sage-light)', opacity: 0.6 }}>Survival Rate</p>
                  <svg viewBox="0 0 160 30" className="w-full h-8">
                    <polyline points="0,25 20,20 40,22 60,15 80,17 100,10 120,8 140,5 160,3" fill="none" stroke="var(--color-sage)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="160" cy="3" r="3" fill="var(--color-clay)" />
                  </svg>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Contact Footer Section
function ContactFooter({ processModeActive }: { processModeActive: boolean }) {
  const [fields, setFields] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => { setSent(false); setFields({ name: '', email: '', message: '' }); }, 3500);
  }

  const inputStyle = (name: string) => ({
    backgroundColor: 'rgba(255,255,255,0.07)',
    border: `1px solid ${focused === name ? 'var(--color-sage)' : 'rgba(201,212,189,0.2)'}`,
    color: 'white',
    borderRadius: '12px',
    padding: '14px 16px',
    fontFamily: 'var(--font-sans)',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.2s ease',
    width: '100%',
  });

  return (
    <footer id="contact" style={{ backgroundColor: 'var(--color-forest)' }}>
      {/* Contact strip */}
      <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-sage-light)', opacity: 0.7 }}>
            Let's Talk Impact
          </p>
          <h2 className="mb-6" style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.8rem,3vw,2.5rem)', color: 'white', lineHeight: 1.15 }}>
            Ready to turn your platform into a force for good?
          </h2>
          <p className="text-sm leading-relaxed mb-8" style={{ color: 'var(--color-sage-light)', opacity: 0.8 }}>
            Whether you're a game studio, travel platform, or enterprise brand — if your users do anything, we can turn it into verified environmental impact.
          </p>
          <div className="flex gap-4">
            {['linkedin', 'twitter', 'instagram'].map(social => (
              <a
                key={social}
                href="#"
                aria-label={social}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:-translate-y-1 focus:outline-none focus-visible:ring-2"
                style={{ backgroundColor: 'rgba(201,212,189,0.12)', color: 'var(--color-sage-light)' }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  {social === 'linkedin' && <path d="M2 2h4v12H2zM6 6h3.5v1.5S10.2 6 12 6c2 0 2 1.5 2 3v5h-3.5V9.5c0-1-.3-1.5-1-1.5-.8 0-1 .5-1 1.5V15H6z" />}
                  {social === 'twitter' && <path d="M14 2.5s-.8 1-1.5 1.2C11.8 2.7 11 2 10 2c-1.7 0-2.9 1.4-2.7 3C5 4.8 3 3.5 2 2c-.8 2 0 3.5 1.2 4.3-.7 0-1.2-.2-1.7-.5.1 2 1.3 3 2.5 3.3-.8.2-1.6.1-2 0 .6 1.6 2 2.3 3.5 2.3C4.5 12.5 2.5 13 0 13c2 1.3 4.3 2 6.7 2 8 0 12-6.7 11.5-13.2C19.2 1 14 2.5 14 2.5z" />}
                  {social === 'instagram' && <path d="M8 2c-1.6 0-1.8 0-2.5.1-2 .1-3.1 1.2-3.3 3.2C2 6 2 6.2 2 8s0 1.9.1 2.5c.1 2 1.2 3.1 3.2 3.3C6 14 6.2 14 8 14s1.9 0 2.5-.1c2-.1 3.1-1.2 3.3-3.2C14 10 14 9.8 14 8s0-1.9-.1-2.5c-.1-2-1.2-3.1-3.2-3.3C10 2 9.8 2 8 2zm0 1.4c1.6 0 1.7 0 2.3.1 1.4.1 2 .7 2.1 2.1.1.6.1.7.1 2.4s0 1.8-.1 2.3c-.1 1.4-.7 2-2.1 2.1-.6.1-.7.1-2.3.1s-1.8 0-2.3-.1c-1.4-.1-2-.7-2.1-2.1C3.5 9.7 3.5 9.6 3.5 8s0-1.8.1-2.3c.1-1.4.7-2 2.1-2.1.5-.1.7-.1 2.3-.1zM8 5.2A2.8 2.8 0 1 0 8 10.8 2.8 2.8 0 0 0 8 5.2zm0 1.4A1.4 1.4 0 1 1 8 9.4 1.4 1.4 0 0 1 8 6.6zm2.9-.2a.65.65 0 1 0 0 1.3.65.65 0 0 0 0-1.3z" />}
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold" style={{ fontFamily: 'var(--font-serif)', color: 'white' }}>Send us a message</h3>
            <ProcessPin
              isActive={processModeActive}
              noteId={DESIGN_NOTES.contactForm.id}
              title={DESIGN_NOTES.contactForm.title}
              description={DESIGN_NOTES.contactForm.description}
              position="left"
              index={6}
            />
          </div>

          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="success"
                className="flex flex-col items-center justify-center gap-4 h-64 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--color-sage)' }}>
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M5 14l7 7L23 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" /></svg>
                </div>
                <p className="text-lg font-semibold" style={{ fontFamily: 'var(--font-serif)', color: 'white' }}>Message received 🌱</p>
                <p className="text-sm" style={{ color: 'var(--color-sage-light)', opacity: 0.75 }}>We'll be in touch within one business day.</p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="flex flex-col gap-4"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {[
                  { id: 'name', label: 'Your name', type: 'text' },
                  { id: 'email', label: 'Work email', type: 'email' },
                ].map(field => (
                  <div key={field.id} className="relative">
                    <input
                      id={field.id}
                      type={field.type}
                      value={fields[field.id as 'name' | 'email']}
                      onChange={e => setFields(v => ({ ...v, [field.id]: e.target.value }))}
                      onFocus={() => setFocused(field.id)}
                      onBlur={() => setFocused(null)}
                      placeholder={field.label}
                      required
                      style={inputStyle(field.id)}
                    />
                  </div>
                ))}
                <textarea
                  id="message"
                  value={fields.message}
                  onChange={e => setFields(v => ({ ...v, message: e.target.value }))}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                  placeholder="Tell us about your platform..."
                  required
                  rows={4}
                  style={{ ...inputStyle('message'), resize: 'none' }}
                />
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2"
                  style={{ backgroundColor: 'var(--color-clay)', color: 'white', fontFamily: 'var(--font-sans)' }}
                >
                  Send Message
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer links */}
      <div className="border-t" style={{ borderColor: 'rgba(201,212,189,0.1)' }}>
        <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(201,212,189,0.15)' }}>
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--color-sage)' }} />
              </div>
              <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, color: 'white' }}>dots<span style={{ color: 'var(--color-sage)' }}>.</span>eco</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--color-sage-light)', opacity: 0.6, maxWidth: '200px' }}>
              Environmental impact-as-a-service. Turn any user action into a verified real-world impact.
            </p>
          </div>
          {[
            { label: 'Resources', links: ['Blog', 'Case Studies', 'API Docs', 'Impact Reports'] },
            { label: 'Solutions', links: ['For Games', 'For Travel', 'For Events', 'For Enterprise'] },
          ].map(col => (
            <div key={col.label}>
              <h4 className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--color-sage-light)', opacity: 0.5 }}>{col.label}</h4>
              <ul className="flex flex-col gap-2">
                {col.links.map(link => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm transition-all hover:opacity-100"
                      style={{ color: 'var(--color-sage-light)', opacity: 0.7, fontFamily: 'var(--font-sans)' }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-6 pb-8 flex flex-wrap gap-4 justify-between items-center">
          <p className="text-xs" style={{ color: 'var(--color-sage-light)', opacity: 0.4 }}>
            © 2026 Concept Redesign · Unofficial Case Study · Not affiliated with Dots.eco
          </p>
          <div className="flex gap-4">
            {['Privacy', 'Terms'].map(l => (
              <a key={l} href="#" className="text-xs hover:opacity-100 transition-opacity" style={{ color: 'var(--color-sage-light)', opacity: 0.4 }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main LandingPage component
export function LandingPage({ processModeActive }: LandingPageProps) {
  const { ref: heroRef } = useInView(0.01);

  return (
    <main>
      <Navbar processModeActive={processModeActive} />
      {/* Hero */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-32 pb-16 overflow-hidden"
        style={{ backgroundColor: 'var(--color-bg-base)' }}
      >
        <HeroCanvas />
        {/* Radial gradient overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 70% 60% at center, transparent 40%, var(--color-bg-base) 100%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.p
            className="text-xs font-semibold uppercase tracking-widest mb-6"
            style={{ color: 'var(--color-sage)' }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            Environmental Impact-as-a-Service
          </motion.p>
          <motion.h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.8rem, 5vw, 4.5rem)',
              color: 'var(--color-ink)',
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              fontWeight: 700,
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            Every casual action,<br />
            <span style={{ color: 'var(--color-forest)' }}>a real-world impact</span>
          </motion.h1>
          <motion.p
            className="mt-6 max-w-xl mx-auto text-base md:text-lg leading-relaxed"
            style={{ color: 'var(--color-ink-muted)' }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Game milestones, hotel reviews, event check-ins — we convert the everyday actions inside your platform into verified environmental impact across 45+ countries.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
          >
            <a
              href="#contact"
              className="px-8 py-3.5 rounded-full text-sm font-semibold transition-all hover:-translate-y-1 focus:outline-none focus-visible:ring-2"
              style={{ backgroundColor: 'var(--color-forest)', color: 'white', fontFamily: 'var(--font-sans)', boxShadow: '0 12px 40px -8px rgba(36,61,44,0.45)' }}
            >
              Start your impact journey
            </a>
            <a
              href="#"
              className="px-8 py-3.5 rounded-full text-sm font-semibold border transition-all hover:-translate-y-1 focus:outline-none focus-visible:ring-2"
              style={{ backgroundColor: 'transparent', color: 'var(--color-forest)', borderColor: 'var(--color-sage-light)', fontFamily: 'var(--font-sans)' }}
            >
              Explore impact types
            </a>
          </motion.div>

          {processModeActive && (
            <div className="absolute -bottom-2 right-4">
              <ProcessPin
                isActive={processModeActive}
                noteId={DESIGN_NOTES.heroCanvas.id}
                title={DESIGN_NOTES.heroCanvas.title}
                description={DESIGN_NOTES.heroCanvas.description}
                position="top"
                index={2}
              />
            </div>
          )}
        </div>

        {/* Scroll cue */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 1.2 }}
        >
          <span className="text-[10px] uppercase tracking-widest" style={{ color: 'var(--color-ink-muted)' }}>Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg width="16" height="22" viewBox="0 0 16 22" fill="none"><rect x="1" y="1" width="14" height="20" rx="7" stroke="var(--color-ink-muted)" strokeWidth="1.5" /><rect x="7" y="5" width="2" height="5" rx="1" fill="var(--color-ink-muted)" /></svg>
          </motion.div>
        </motion.div>
      </section>

      <TrustMarquee processModeActive={processModeActive} />
      <HowItWorks processModeActive={processModeActive} />
      <ImpactCounters />
      <Testimonials />
      <CertificateCard processModeActive={processModeActive} />
      <ContactFooter processModeActive={processModeActive} />
    </main>
  );
}
