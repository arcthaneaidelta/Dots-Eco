import { ProcessPin } from '../components/ProcessMode';
import { DESIGN_NOTES } from '../data/mockData';

interface DesignSystemPageProps {
  processModeActive: boolean;
}

const COLORS = [
  { token: '--color-bg-base', hex: '#FAF7F1', label: 'BG Base', use: 'Primary page background' },
  { token: '--color-bg-alt', hex: '#F2EEE3', label: 'BG Alt', use: 'Alternating section background' },
  { token: '--color-surface', hex: '#FFFFFF', label: 'Surface', use: 'Cards, elevated panels' },
  { token: '--color-ink', hex: '#242821', label: 'Ink', use: 'Primary text' },
  { token: '--color-ink-muted', hex: '#5B5F54', label: 'Ink Muted', use: 'Secondary text' },
  { token: '--color-forest', hex: '#243D2C', label: 'Forest', use: 'Dark sections, primary buttons' },
  { token: '--color-sage', hex: '#7C9473', label: 'Sage', use: 'Mid green accents, icons' },
  { token: '--color-sage-light', hex: '#C9D4BD', label: 'Sage Light', use: 'Tints, hover backgrounds' },
  { token: '--color-clay', hex: '#C97B57', label: 'Clay', use: 'CTA highlight (max 1 per view)' },
  { token: '--color-clay-light', hex: '#EBD3C2', label: 'Clay Light', use: 'Soft tag backgrounds' },
  { token: '--color-ocean', hex: '#4F7C79', label: 'Ocean', use: 'Secondary accent, data viz' },
  { token: '--color-sand', hex: '#E7DCC6', label: 'Sand', use: 'Card borders, dividers' },
  { token: '--color-gold', hex: '#C9A84C', label: 'Gold', use: 'Certificate/achievement moments' },
];

const TYPE_SCALE = [
  { label: 'H1 Display', size: '4.5rem', font: 'Fraunces', weight: '700', sample: 'Real-world impact, verified', tracking: '-0.02em' },
  { label: 'H2 Headline', size: '3rem', font: 'Fraunces', weight: '600', sample: 'Every action earns a certificate', tracking: '-0.01em' },
  { label: 'H3 Section', size: '1.5rem', font: 'Fraunces', weight: '600', sample: 'Global Impact Map', tracking: '0' },
  { label: 'Body', size: '1.05rem', font: 'Inter', weight: '400', sample: 'Game milestones, hotel reviews, event check-ins — normal everyday actions.', tracking: '0' },
  { label: 'Small / Meta', size: '0.875rem', font: 'Inter', weight: '500', sample: 'Environmental impact-as-a-service · B Corp certified', tracking: '0' },
  { label: 'Eyebrow Label', size: '0.75rem', font: 'Inter', weight: '700', sample: 'HOW IT WORKS', tracking: '0.08em' },
];

const SPACING_SCALE = [8, 16, 24, 32, 48, 64, 96, 128];

type ButtonState = 'default' | 'hover' | 'active' | 'disabled';

const BUTTON_STATES: ButtonState[] = ['default', 'hover', 'active', 'disabled'];

function ColorSwatch({ color }: { color: typeof COLORS[0] }) {
  const isLight = ['#FAF7F1', '#F2EEE3', '#FFFFFF', '#C9D4BD', '#EBD3C2', '#E7DCC6'].includes(color.hex);
  return (
    <div
      className="rounded-2xl overflow-hidden border"
      style={{ borderColor: 'var(--color-sand)' }}
    >
      <div className="h-20 w-full" style={{ backgroundColor: color.hex }} />
      <div className="p-3" style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="font-semibold text-sm mb-0.5" style={{ color: 'var(--color-ink)', fontFamily: 'var(--font-sans)' }}>{color.label}</div>
        <div className="text-xs mb-1 font-mono" style={{ color: 'var(--color-ink-muted)' }}>{color.hex}</div>
        <div className="text-[10px]" style={{ color: 'var(--color-ink-muted)', opacity: 0.7 }}>{color.use}</div>
      </div>
    </div>
  );
}

function ButtonPreview({ variant, state }: { variant: 'primary' | 'secondary' | 'ghost'; state: ButtonState }) {
  const styles: Record<string, Record<ButtonState, React.CSSProperties>> = {
    primary: {
      default: { backgroundColor: 'var(--color-forest)', color: 'white' },
      hover: { backgroundColor: '#1a2d20', color: 'white', transform: 'translateY(-3px)', boxShadow: '0 12px 32px -8px rgba(36,61,44,0.4)' },
      active: { backgroundColor: '#0f1a12', color: 'white', transform: 'translateY(0px)' },
      disabled: { backgroundColor: 'var(--color-sage-light)', color: 'var(--color-ink-muted)', cursor: 'not-allowed' },
    },
    secondary: {
      default: { backgroundColor: 'var(--color-clay)', color: 'white' },
      hover: { backgroundColor: '#b56a46', color: 'white', transform: 'translateY(-3px)' },
      active: { backgroundColor: '#9d5a38', color: 'white' },
      disabled: { backgroundColor: 'var(--color-clay-light)', color: 'var(--color-ink-muted)', cursor: 'not-allowed' },
    },
    ghost: {
      default: { backgroundColor: 'transparent', color: 'var(--color-forest)', border: '1.5px solid var(--color-sage-light)' },
      hover: { backgroundColor: 'var(--color-sage-light)', color: 'var(--color-forest)', border: '1.5px solid var(--color-sage)' },
      active: { backgroundColor: 'var(--color-sand)', color: 'var(--color-forest)', border: '1.5px solid var(--color-sage)' },
      disabled: { backgroundColor: 'transparent', color: 'var(--color-ink-muted)', border: '1.5px solid var(--color-sand)', cursor: 'not-allowed' },
    },
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        className="px-5 py-2.5 rounded-full text-sm font-semibold transition-all"
        style={{ fontFamily: 'var(--font-sans)', ...styles[variant][state] }}
        disabled={state === 'disabled'}
        tabIndex={state === 'disabled' ? -1 : undefined}
      >
        {variant.charAt(0).toUpperCase() + variant.slice(1)}
      </button>
      <span className="text-[10px] uppercase tracking-widest" style={{ color: 'var(--color-ink-muted)' }}>{state}</span>
    </div>
  );
}

export function DesignSystemPage({ processModeActive }: DesignSystemPageProps) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-bg-alt)' }}>
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-12">
        <div className="flex items-start justify-between mb-2">
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--color-sage)' }}>Design System</p>
          {processModeActive && (
            <ProcessPin
              isActive={processModeActive}
              noteId={DESIGN_NOTES.designSystemColors.id}
              title={DESIGN_NOTES.designSystemColors.title}
              description={DESIGN_NOTES.designSystemColors.description}
              position="left"
              index={10}
            />
          )}
        </div>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.5rem,4vw,3.5rem)', color: 'var(--color-ink)', lineHeight: 1.1, letterSpacing: '-0.02em', fontWeight: 700 }}>
          One system, two surfaces
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed" style={{ color: 'var(--color-ink-muted)' }}>
          This is the component foundation the marketing site and dashboard both draw from — tokens, typography, components, and spacing defined once and consumed everywhere. It's what turns a site into a system.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-24 space-y-16">

        {/* Color Palette */}
        <section>
          <h2 className="text-2xl font-semibold mb-2" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink)' }}>Color Palette</h2>
          <p className="text-sm mb-8" style={{ color: 'var(--color-ink-muted)' }}>
            "Soft earth" — desaturated, warm, paper-like. 90% of any screen is bg-base/bg-alt/ink/sage-light. Clay and gold are seasoning, not the meal.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {COLORS.map(c => <ColorSwatch key={c.token} color={c} />)}
          </div>
        </section>

        {/* Typography */}
        <section>
          <h2 className="text-2xl font-semibold mb-2" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink)' }}>Typography</h2>
          <p className="text-sm mb-8" style={{ color: 'var(--color-ink-muted)' }}>
            <strong>Fraunces</strong> (warm editorial serif) for display + headlines. <strong>Inter</strong> for body and UI. Line-height 1.15 for display, 1.6 for body.
          </p>
          <div className="space-y-6">
            {TYPE_SCALE.map(t => (
              <div
                key={t.label}
                className="rounded-2xl p-6 border flex flex-wrap gap-4 items-baseline justify-between"
                style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-sand)' }}
              >
                <div className="flex-1 min-w-0">
                  <p
                    className="truncate"
                    style={{
                      fontFamily: t.font === 'Fraunces' ? 'var(--font-serif)' : 'var(--font-sans)',
                      fontSize: t.size,
                      fontWeight: t.weight,
                      color: 'var(--color-ink)',
                      letterSpacing: t.tracking,
                      lineHeight: t.font === 'Fraunces' ? 1.15 : 1.6,
                    }}
                  >
                    {t.sample}
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-xs font-bold" style={{ color: 'var(--color-ink)', fontFamily: 'var(--font-sans)' }}>{t.label}</div>
                  <div className="text-[10px] mt-0.5 font-mono" style={{ color: 'var(--color-ink-muted)' }}>{t.font} · {t.size} · {t.weight}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Buttons */}
        <section>
          <h2 className="text-2xl font-semibold mb-2" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink)' }}>Button Variants & States</h2>
          <p className="text-sm mb-8" style={{ color: 'var(--color-ink-muted)' }}>
            Pill shape (border-radius: 999px). No sharp corners. Hover lifts with transform only. Focus state uses sage ring for keyboard accessibility.
          </p>
          <div
            className="rounded-2xl p-8 border"
            style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-sand)' }}
          >
            <div className="grid grid-cols-4 gap-6">
              <div /> {/* spacer */}
              {BUTTON_STATES.map(s => (
                <div key={s} className="text-center text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--color-ink-muted)' }}>{s}</div>
              ))}
              {(['primary', 'secondary', 'ghost'] as const).map(variant => (
                <>
                  <div key={`${variant}-label`} className="flex items-center">
                    <span className="text-sm font-semibold capitalize" style={{ color: 'var(--color-ink)', fontFamily: 'var(--font-sans)' }}>{variant}</span>
                  </div>
                  {BUTTON_STATES.map(state => (
                    <ButtonPreview key={`${variant}-${state}`} variant={variant} state={state} />
                  ))}
                </>
              ))}
            </div>
          </div>
        </section>

        {/* Components */}
        <section>
          <h2 className="text-2xl font-semibold mb-8" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink)' }}>Component Specimens</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Card */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: 'var(--color-ink-muted)' }}>Card</p>
              <div
                className="rounded-3xl p-6 border"
                style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-sand)', boxShadow: '0 20px 60px -15px rgba(36,40,33,0.08)' }}
              >
                <div className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center" style={{ backgroundColor: 'var(--color-bg-alt)' }}>
                  <div className="w-4 h-4 rounded-full" style={{ backgroundColor: 'var(--color-sage)' }} />
                </div>
                <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink)' }}>Example Card</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-ink-muted)' }}>Border radius: 20px. Shadow: soft 60px blur, 0.08 opacity. Border: 1px sand.</p>
              </div>
            </div>

            {/* Tags */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: 'var(--color-ink-muted)' }}>Tags / Badges</p>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'Trees Planted', bg: 'var(--color-sage-light)', color: 'var(--color-forest)' },
                  { label: 'Ocean Plastic', bg: 'rgba(79,124,121,0.15)', color: 'var(--color-ocean)' },
                  { label: 'Sea Turtles', bg: 'var(--color-clay-light)', color: 'var(--color-clay)' },
                  { label: 'B Corp', bg: 'var(--color-bg-alt)', color: 'var(--color-ink)' },
                  { label: 'Verified', bg: 'var(--color-forest)', color: 'white' },
                ].map(tag => (
                  <span
                    key={tag.label}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold"
                    style={{ backgroundColor: tag.bg, color: tag.color, fontFamily: 'var(--font-sans)' }}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Form input */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: 'var(--color-ink-muted)' }}>Form Input</p>
              <div className="flex flex-col gap-3">
                <input
                  type="text"
                  placeholder="Default state"
                  className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus-visible:ring-2"
                  style={{
                    borderColor: 'var(--color-sand)',
                    backgroundColor: 'var(--color-surface)',
                    color: 'var(--color-ink)',
                    fontFamily: 'var(--font-sans)',
                  }}
                />
                <input
                  type="text"
                  placeholder="Focus state"
                  defaultValue="Focus ring: sage green"
                  className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none"
                  style={{
                    borderColor: 'var(--color-sage)',
                    backgroundColor: 'var(--color-surface)',
                    color: 'var(--color-ink)',
                    fontFamily: 'var(--font-sans)',
                    boxShadow: '0 0 0 3px rgba(124,148,115,0.2)',
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Spacing */}
        <section>
          <h2 className="text-2xl font-semibold mb-2" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink)' }}>Spacing Scale</h2>
          <p className="text-sm mb-8" style={{ color: 'var(--color-ink-muted)' }}>8px base grid. All spacing is a multiple of 8.</p>
          <div className="flex flex-wrap items-end gap-4">
            {SPACING_SCALE.map(size => (
              <div key={size} className="flex flex-col items-center gap-2">
                <div
                  className="rounded-lg"
                  style={{
                    width: `${Math.min(size, 80)}px`,
                    height: `${Math.min(size, 80)}px`,
                    backgroundColor: 'var(--color-sage-light)',
                  }}
                />
                <span className="text-[10px] font-mono" style={{ color: 'var(--color-ink-muted)' }}>{size}px</span>
              </div>
            ))}
          </div>
        </section>

        {/* Motion tokens */}
        <section>
          <h2 className="text-2xl font-semibold mb-2" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink)' }}>Motion Tokens</h2>
          <div
            className="rounded-2xl p-6 border"
            style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-sand)' }}
          >
            <table className="w-full text-sm" style={{ fontFamily: 'var(--font-sans)' }}>
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--color-sand)' }}>
                  {['Token', 'Value', 'Use'].map(h => (
                    <th key={h} className="text-left py-3 text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--color-ink-muted)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { token: 'ease-standard', value: 'cubic-bezier(0.22, 1, 0.36, 1)', use: 'Section reveals, page transitions' },
                  { token: 'ease-snappy', value: 'cubic-bezier(0.4, 0, 0.2, 1)', use: 'Micro-interactions, hover, click' },
                  { token: 'duration-micro', value: '150–250ms', use: 'Button hover, state changes' },
                  { token: 'duration-reveal', value: '500–700ms', use: 'Section scroll reveals' },
                  { token: 'duration-transition', value: '600–900ms', use: 'Page/route transitions' },
                ].map(row => (
                  <tr key={row.token} className="border-b last:border-0" style={{ borderColor: 'var(--color-bg-alt)' }}>
                    <td className="py-3 font-mono text-xs" style={{ color: 'var(--color-forest)' }}>{row.token}</td>
                    <td className="py-3 font-mono text-xs" style={{ color: 'var(--color-ink-muted)' }}>{row.value}</td>
                    <td className="py-3 text-xs" style={{ color: 'var(--color-ink-muted)' }}>{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

      </div>

      {/* Footer disclaimer */}
      <div className="text-center pb-16 px-6">
        <p className="text-xs" style={{ color: 'var(--color-ink-muted)', opacity: 0.5 }}>
          Concept Redesign · Unofficial Case Study · Not affiliated with Dots.eco
        </p>
      </div>
    </div>
  );
}
