import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ProcessPin } from '../components/ProcessMode';
import { METRIC_CARDS, MAP_PINS, RECENT_ACTIVITIES, CAMPAIGNS, DESIGN_NOTES } from '../data/mockData';

interface DashboardPageProps {
  processModeActive: boolean;
}

// Mini sparkline SVG
function Sparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 80, h = 28;
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * h;
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-20 h-7" aria-hidden="true">
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={w} cy={h - ((data[data.length - 1] - min) / range) * h} r="2.5" fill={color} />
    </svg>
  );
}

// Metric card
function MetricCard({ card, index, processModeActive }: { card: typeof METRIC_CARDS[0]; index: number; processModeActive: boolean }) {
  return (
    <motion.div
      className="rounded-2xl p-5 flex flex-col gap-3 border relative"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-sand)',
        boxShadow: '0 4px 24px -8px rgba(36,40,33,0.07)',
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium" style={{ color: 'var(--color-ink-muted)', fontFamily: 'var(--font-sans)' }}>{card.title}</p>
        {index === 0 && processModeActive && (
          <ProcessPin
            isActive={processModeActive}
            noteId={DESIGN_NOTES.dashboardMetrics.id}
            title={DESIGN_NOTES.dashboardMetrics.title}
            description={DESIGN_NOTES.dashboardMetrics.description}
            position="bottom"
            index={7}
          />
        )}
      </div>
      <div className="flex items-end justify-between">
        <div>
          <div className="text-2xl font-bold tabular-nums" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink)' }}>{card.value}</div>
          <div className="flex items-center gap-1 mt-1">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d={card.isPositive ? "M2 8 L6 3 L10 8" : "M2 4 L6 9 L10 4"} stroke={card.isPositive ? 'var(--color-sage)' : 'var(--color-clay)'} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="text-xs font-semibold" style={{ color: card.isPositive ? 'var(--color-sage)' : 'var(--color-clay)' }}>{card.trend}</span>
            <span className="text-xs" style={{ color: 'var(--color-ink-muted)' }}>vs last month</span>
          </div>
        </div>
        <Sparkline data={card.sparkline} color={card.color} />
      </div>
    </motion.div>
  );
}

// World map with SVG pins
function WorldMap({ processModeActive }: { processModeActive: boolean }) {
  const [activePin, setActivePin] = useState<string | null>(null);

  return (
    <div
      className="rounded-2xl p-6 border relative overflow-hidden"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-sand)',
        boxShadow: '0 4px 24px -8px rgba(36,40,33,0.07)',
      }}
    >
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-semibold text-base" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink)' }}>
          Global Impact Map
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-xs px-3 py-1 rounded-full" style={{ backgroundColor: 'var(--color-sage-light)', color: 'var(--color-forest)' }}>
            {MAP_PINS.length} Active Projects
          </span>
          {processModeActive && (
            <ProcessPin
              isActive={processModeActive}
              noteId={DESIGN_NOTES.dashboardMap.id}
              title={DESIGN_NOTES.dashboardMap.title}
              description={DESIGN_NOTES.dashboardMap.description}
              position="left"
              index={8}
            />
          )}
        </div>
      </div>

      {/* Flat world map SVG background */}
      <div className="relative w-full" style={{ paddingBottom: '45%' }}>
        <div className="absolute inset-0 rounded-xl overflow-hidden" style={{ backgroundColor: 'var(--color-bg-alt)' }}>
          {/* Simplified world SVG paths */}
          <svg viewBox="0 0 1000 450" className="w-full h-full opacity-40" aria-hidden="true" style={{ fill: 'var(--color-sage-light)', stroke: 'var(--color-sage)', strokeWidth: 0.5 }}>
            {/* Americas */}
            <path d="M 100 80 L 130 70 L 160 90 L 155 140 L 170 180 L 160 220 L 140 250 L 120 280 L 90 300 L 70 280 L 60 250 L 80 220 L 75 180 L 90 140 L 85 100 Z" />
            <path d="M 170 200 L 200 180 L 230 200 L 250 240 L 240 290 L 220 340 L 190 370 L 160 360 L 150 320 L 160 280 L 155 240 Z" />
            {/* Europe */}
            <path d="M 440 60 L 480 55 L 510 70 L 520 100 L 500 120 L 470 130 L 450 120 L 430 100 L 435 80 Z" />
            {/* Africa */}
            <path d="M 460 150 L 500 140 L 530 150 L 550 200 L 545 260 L 520 320 L 490 360 L 460 370 L 430 340 L 420 280 L 430 220 L 440 180 Z" />
            {/* Asia */}
            <path d="M 530 60 L 600 50 L 680 60 L 730 80 L 760 120 L 750 160 L 700 180 L 650 170 L 600 160 L 560 140 L 540 110 L 520 90 Z" />
            <path d="M 700 130 L 760 120 L 800 140 L 830 180 L 820 220 L 790 250 L 750 260 L 720 240 L 700 200 L 710 170 Z" />
            {/* Oceania */}
            <path d="M 770 280 L 820 270 L 850 290 L 860 330 L 840 360 L 800 370 L 770 350 L 760 320 Z" />
          </svg>

          {/* Project pins */}
          {MAP_PINS.map((pin, i) => (
            <div
              key={pin.id}
              className="absolute"
              style={{ left: `${pin.coords.x}%`, top: `${pin.coords.y}%`, transform: 'translate(-50%,-50%)' }}
            >
              {/* Pulsing rings - staggered */}
              {[0, 1].map(ring => (
                <span
                  key={ring}
                  className="absolute inset-0 rounded-full animate-ping"
                  style={{
                    backgroundColor: 'var(--color-sage)',
                    opacity: 0.25,
                    animationDelay: `${i * 0.4 + ring * 0.6}s`,
                    animationDuration: '2.5s',
                    transform: `scale(${1 + ring * 0.5})`,
                  }}
                />
              ))}
              <button
                className="relative z-10 w-4 h-4 rounded-full border-2 border-white focus:outline-none focus-visible:ring-2 transition-transform hover:scale-125"
                style={{ backgroundColor: 'var(--color-sage)' }}
                onClick={() => setActivePin(activePin === pin.id ? null : pin.id)}
                aria-label={`Project: ${pin.name}`}
                aria-expanded={activePin === pin.id}
              />

              {/* Popover */}
              {activePin === pin.id && (
                <motion.div
                  className="absolute z-30 w-52 rounded-2xl p-4 text-left pointer-events-none"
                  style={{
                    bottom: '120%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    backgroundColor: 'var(--color-forest)',
                    boxShadow: '0 16px 48px -12px rgba(36,40,33,0.4)',
                  }}
                  initial={{ opacity: 0, y: 6, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--color-sage-light)', opacity: 0.6 }}>{pin.country}</p>
                  <p className="text-sm font-semibold mb-2" style={{ fontFamily: 'var(--font-serif)', color: 'white' }}>{pin.name}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(201,212,189,0.15)', color: 'var(--color-sage-light)' }}>{pin.impactType}</span>
                  </div>
                  <p className="text-xs font-bold mt-2" style={{ color: 'var(--color-clay)' }}>{pin.impactQuantity}</p>
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Campaign bar chart
function CampaignChart() {
  const [shown, setShown] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShown(true); obs.disconnect(); }
    }, { threshold: 0.2 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const maxActions = Math.max(...CAMPAIGNS.map(c => c.actions));

  return (
    <div
      ref={ref}
      className="rounded-2xl p-6 border"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-sand)',
        boxShadow: '0 4px 24px -8px rgba(36,40,33,0.07)',
      }}
    >
      <h3 className="font-semibold text-base mb-1" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink)' }}>Campaign Performance</h3>
      <p className="text-xs mb-6" style={{ color: 'var(--color-ink-muted)' }}>Actions converted to verified impact by partner</p>
      <div className="flex flex-col gap-5">
        {CAMPAIGNS.map((campaign, i) => (
          <div key={campaign.name} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium truncate max-w-[70%]" style={{ color: 'var(--color-ink)' }}>{campaign.name}</span>
              <span className="text-xs font-bold tabular-nums" style={{ color: 'var(--color-sage)' }}>{(campaign.actions / 1000).toFixed(0)}k</span>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--color-bg-alt)' }}>
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: i % 2 === 0 ? 'var(--color-sage)' : 'var(--color-ocean)' }}
                initial={{ width: 0 }}
                animate={{ width: shown ? `${(campaign.actions / maxActions) * 100}%` : 0 }}
                transition={{ delay: i * 0.15 + 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <span className="text-[10px]" style={{ color: 'var(--color-ink-muted)' }}>{campaign.impact}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Activity feed
function ActivityFeed({ processModeActive }: { processModeActive: boolean }) {
  return (
    <div
      className="rounded-2xl border overflow-hidden"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-sand)',
        boxShadow: '0 4px 24px -8px rgba(36,40,33,0.07)',
      }}
    >
      <div className="px-6 py-4 border-b flex items-center justify-between" style={{ borderColor: 'var(--color-sand)' }}>
        <div>
          <h3 className="font-semibold text-base" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink)' }}>Live Activity</h3>
          <p className="text-xs" style={{ color: 'var(--color-ink-muted)' }}>Real-time impact events</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'var(--color-sage)' }} />
          <span className="text-xs font-medium" style={{ color: 'var(--color-sage)' }}>Live</span>
          {processModeActive && (
            <ProcessPin
              isActive={processModeActive}
              noteId={DESIGN_NOTES.dashboardFeed.id}
              title={DESIGN_NOTES.dashboardFeed.title}
              description={DESIGN_NOTES.dashboardFeed.description}
              position="left"
              index={9}
            />
          )}
        </div>
      </div>
      <div className="divide-y" style={{ borderColor: 'var(--color-sand)' }}>
        {RECENT_ACTIVITIES.map((event, i) => (
          <motion.div
            key={event.id}
            className="px-6 py-4 flex items-start gap-4"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5"
              style={{ backgroundColor: 'var(--color-sage-light)', color: 'var(--color-forest)' }}
            >
              {event.partner[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold" style={{ color: 'var(--color-ink)' }}>
                <span style={{ color: 'var(--color-ink-muted)' }}>{event.partner}</span>
                {' → '}
                {event.action}
              </p>
              <p className="text-xs mt-0.5" style={{ color: 'var(--color-sage)' }}>⟶ {event.impact}</p>
            </div>
            <span className="text-[10px] flex-shrink-0" style={{ color: 'var(--color-ink-muted)' }}>{event.timeAgo}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Sidebar nav
function Sidebar({ collapsed }: { collapsed: boolean }) {
  const navItems = [
    { label: 'Overview', icon: 'M3 13l9-9 9 9M5 11v8h6v-5h6v5h6V11', active: true },
    { label: 'Impact Map', icon: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z', active: false },
    { label: 'Campaigns', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', active: false, disabled: true },
    { label: 'Certificates', icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z', active: false, disabled: true },
    { label: 'Settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z', active: false, disabled: true },
  ];

  return (
    <aside
      className="hidden md:flex flex-col py-6 transition-all duration-300"
      style={{
        width: collapsed ? '64px' : '220px',
        backgroundColor: 'var(--color-surface)',
        borderRight: '1px solid var(--color-sand)',
        flexShrink: 0,
      }}
    >
      {/* Logo */}
      <div className={`flex items-center gap-2 px-4 mb-8 ${collapsed ? 'justify-center' : ''}`}>
        <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'var(--color-forest)' }}>
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: 'var(--color-sage-light)' }} />
        </div>
        {!collapsed && (
          <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, color: 'var(--color-forest)', fontSize: '1rem' }}>
            dots<span style={{ color: 'var(--color-sage)' }}>.</span>eco
          </span>
        )}
      </div>

      <nav className="flex-1 flex flex-col gap-1 px-2">
        {navItems.map(item => (
          <div key={item.label} className="relative">
            <button
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-left focus:outline-none focus-visible:ring-2 ${item.disabled ? 'opacity-40 cursor-not-allowed' : 'hover:bg-[var(--color-bg-alt)]'}`}
              style={{
                backgroundColor: item.active ? 'var(--color-forest)' : 'transparent',
                color: item.active ? 'white' : 'var(--color-ink-muted)',
              }}
              disabled={item.disabled}
              aria-current={item.active ? 'page' : undefined}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-shrink-0">
                <path d={item.icon} />
              </svg>
              {!collapsed && (
                <span className="text-sm font-medium" style={{ fontFamily: 'var(--font-sans)' }}>{item.label}</span>
              )}
            </button>
            {item.disabled && !collapsed && (
              <span
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full"
                style={{ backgroundColor: 'var(--color-sand)', color: 'var(--color-ink-muted)' }}
              >
                Soon
              </span>
            )}
          </div>
        ))}
      </nav>

      {/* Avatar */}
      <div className={`px-4 flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
          style={{ backgroundColor: 'var(--color-sage-light)', color: 'var(--color-forest)' }}
        >
          JD
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="text-xs font-semibold truncate" style={{ color: 'var(--color-ink)' }}>Jordan Demo</p>
            <p className="text-[10px] truncate" style={{ color: 'var(--color-ink-muted)' }}>Partner Manager</p>
          </div>
        )}
      </div>
    </aside>
  );
}

export function DashboardPage({ processModeActive }: DashboardPageProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: 'var(--color-bg-alt)' }}>
      <Sidebar collapsed={sidebarCollapsed} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header
          className="flex items-center justify-between px-6 py-4 border-b"
          style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-sand)' }}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarCollapsed(v => !v)}
              className="hidden md:flex p-2 rounded-lg transition-colors hover:bg-[var(--color-bg-alt)] focus:outline-none focus-visible:ring-2"
              aria-label="Toggle sidebar"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect y="2" width="16" height="2" rx="1" fill="var(--color-ink-muted)" /><rect y="7" width="10" height="2" rx="1" fill="var(--color-ink-muted)" /><rect y="12" width="16" height="2" rx="1" fill="var(--color-ink-muted)" /></svg>
            </button>
            <div>
              <h1 className="text-base font-semibold" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink)' }}>Overview</h1>
              <p className="text-xs" style={{ color: 'var(--color-ink-muted)' }}>July 2026 · All campaigns</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {/* Search */}
            <div
              className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl border text-xs"
              style={{ borderColor: 'var(--color-sand)', backgroundColor: 'var(--color-bg-alt)', color: 'var(--color-ink-muted)' }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><circle cx="5" cy="5" r="3.5" stroke="currentColor" strokeWidth="1.5" /><path d="M8 8l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
              Search...
            </div>
            {/* Notification bell */}
            <button
              className="relative p-2 rounded-xl transition-colors hover:bg-[var(--color-bg-alt)] focus:outline-none focus-visible:ring-2"
              aria-label="Notifications"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-ink-muted)" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--color-clay)' }} />
            </button>
            {/* Avatar */}
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" style={{ backgroundColor: 'var(--color-sage-light)', color: 'var(--color-forest)' }}>
              JD
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Metric cards grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {METRIC_CARDS.map((card, i) => (
              <MetricCard key={card.id} card={card} index={i} processModeActive={processModeActive} />
            ))}
          </div>

          {/* Map full width */}
          <WorldMap processModeActive={processModeActive} />

          {/* Campaign chart + activity feed */}
          <div className="grid lg:grid-cols-2 gap-6">
            <CampaignChart />
            <ActivityFeed processModeActive={processModeActive} />
          </div>
        </main>
      </div>
    </div>
  );
}
