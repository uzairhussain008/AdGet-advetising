import React from 'react';
import { Button } from '@/components/ui/Button';

type PreviewState = {
  label: string;
  className?: string;
  disabled?: boolean;
};

const STATES: PreviewState[] = [
  { label: 'Default' },
  { label: 'Hover', className: 'is-hover' },
  { label: 'Focus', className: 'is-focus' },
  { label: 'Active', className: 'is-active' },
  { label: 'Disabled', disabled: true },
];

type VariantSpec = {
  title: string;
  subtitle: string;
  variant: 'glow' | 'shiny' | 'text';
  glow?: 'cyan' | 'green';
  sampleText: string;
  arrow?: boolean;
};

const VARIANTS: VariantSpec[] = [
  {
    title: 'Glow — Cyan (Default)',
    subtitle: 'Secondary actions, navigation links, portfolio & modal actions',
    variant: 'glow',
    glow: 'cyan',
    sampleText: 'See our work',
    arrow: true,
  },
  {
    title: 'Glow — Green (Primary)',
    subtitle: 'Primary conversions, quotes, Basic & Premium plans, WhatsApp & submit',
    variant: 'glow',
    glow: 'green',
    sampleText: 'Start now',
    arrow: true,
  },
  {
    title: 'Shiny',
    subtitle: "Hero Let's talk, Recommended plan Start now, Contact Let's talk, Portal Sign in",
    variant: 'shiny',
    sampleText: "Let's talk",
    arrow: true,
  },
  {
    title: 'Text',
    subtitle: 'Ask a question & Learn more inline links',
    variant: 'text',
    sampleText: 'Learn more',
    arrow: true,
  },
];

const DesignButtonsPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-[#020911] text-white px-5 py-12 sm:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12 pb-6 border-b border-white/10">
          <p className="text-xs uppercase tracking-[0.22em] text-[#3FD6FF] mb-2">
            Internal Preview · noindex
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            Button System — Variants &amp; States
          </h1>
          <p className="mt-2 text-sm text-[#A9C2D3] max-w-2xl">
            Every variant rendered across default, hover, focus, active, and disabled states in both
            normal (44px) and small (36px) sizes on the dark site background.
          </p>
        </header>

        <div className="space-y-12">
          {VARIANTS.map((spec) => (
            <section
              key={spec.title}
              className="rounded-3xl border border-white/[0.08] bg-[#04101C]/70 p-6 sm:p-8"
            >
              <div className="mb-6">
                <h2 className="text-lg font-medium text-white">{spec.title}</h2>
                <p className="text-sm text-[#8CA6BA] mt-1">{spec.subtitle}</p>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#6F8FA6] mb-3">
                    Normal (44px)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                    {STATES.map((state) => (
                      <div
                        key={`md-${state.label}`}
                        className="flex flex-col items-start gap-3 p-4 rounded-2xl bg-[#020911]/80 border border-white/[0.05]"
                      >
                        <span className="text-[11px] uppercase tracking-wider text-[#7A97AC]">
                          {state.label}
                        </span>
                        <Button
                          variant={spec.variant}
                          glow={spec.glow}
                          size="md"
                          arrow={spec.arrow}
                          disabled={state.disabled}
                          className={state.className}
                        >
                          {spec.sampleText}
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-[#6F8FA6] mb-3">
                    Small (36px)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                    {STATES.map((state) => (
                      <div
                        key={`sm-${state.label}`}
                        className="flex flex-col items-start gap-3 p-4 rounded-2xl bg-[#020911]/80 border border-white/[0.05]"
                      >
                        <span className="text-[11px] uppercase tracking-wider text-[#7A97AC]">
                          {state.label}
                        </span>
                        <Button
                          variant={spec.variant}
                          glow={spec.glow}
                          size="sm"
                          arrow={spec.arrow}
                          disabled={state.disabled}
                          className={state.className}
                        >
                          {spec.sampleText}
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-[#6F8FA6] mb-3">
                    Without Arrow / Real Anchor
                  </p>
                  <div className="flex flex-wrap items-center gap-6 p-4 rounded-2xl bg-[#020911]/80 border border-white/[0.05]">
                    <Button variant={spec.variant} glow={spec.glow} size="md">
                      {spec.sampleText}
                    </Button>
                    <Button variant={spec.variant} glow={spec.glow} size="sm">
                      {spec.sampleText}
                    </Button>
                    <Button
                      variant={spec.variant}
                      glow={spec.glow}
                      size="md"
                      arrow={spec.arrow}
                      href="#preview"
                      onClick={(e) => e.preventDefault()}
                    >
                      As link
                    </Button>
                    <Button
                      variant={spec.variant}
                      glow={spec.glow}
                      size="md"
                      arrow={spec.arrow}
                      disabled
                      href="#preview"
                    >
                      Disabled link
                    </Button>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
};

export default DesignButtonsPage;
