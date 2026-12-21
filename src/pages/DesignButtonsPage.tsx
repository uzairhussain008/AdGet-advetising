import React from 'react';
import { Button, type ButtonTone, type ButtonVariant } from '@/components/ui/Button';

type PreviewState = {
  label: string;
  className?: string;
  disabled?: boolean;
};

const STATES: PreviewState[] = [
  { label: 'Rest' },
  { label: 'Hover', className: 'is-hover' },
  { label: 'Focus', className: 'is-focus' },
  { label: 'Active', className: 'is-active' },
  { label: 'Disabled', disabled: true },
];

type VariantSpec = {
  title: string;
  subtitle: string;
  variant: ButtonVariant;
  tone?: ButtonTone;
  sampleText: string;
  sizeNote: string;
  arrow?: boolean;
};

const VARIANTS: VariantSpec[] = [
  {
    title: 'Shiny — Cyan (Default)',
    subtitle: 'Plain 1px glass border at rest; conic neon arc fades in and runs on hover and focus-visible',
    variant: 'shiny',
    tone: 'cyan',
    sampleText: 'See our work',
    sizeNote: 'Normal (46px) · Small (36px)',
    arrow: true,
  },
  {
    title: 'Shiny — Green (Primary)',
    subtitle: 'Plain 1px green glass border at rest; conic neon arc fades in and runs on hover and focus-visible',
    variant: 'shiny',
    tone: 'green',
    sampleText: 'Start now',
    sizeNote: 'Normal (46px) · Small (36px)',
    arrow: true,
  },
  {
    title: 'CTA — Special',
    subtitle: "Hero Let's talk, Recommended Standard Start now, Contact Let's talk, Portal Sign in (runs only in viewport)",
    variant: 'cta',
    sampleText: "Let's talk",
    sizeNote: 'Normal (52px) · Small (36px)',
    arrow: true,
  },
  {
    title: 'Text',
    subtitle: 'Inline link with animated cyan-to-green gradient underline',
    variant: 'text',
    sampleText: 'Show all questions',
    sizeNote: 'Normal (14px) · Small (13px)',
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
            Buttons v3 — Variants &amp; States
          </h1>
          <p className="mt-2 text-sm text-[#A9C2D3] max-w-2xl">
            Plain CSS port of .btn-shiny (cyan &amp; green), .btn-cta (viewport-gated sweep), and
            .btn-text rendered in rest, hover, focus, active, and disabled states across normal and
            small sizes as both &lt;button&gt; and &lt;a&gt; on #020911.
          </p>
        </header>

        <section className="mb-10 rounded-3xl border border-white/[0.08] bg-[#04101C]/70 p-6 sm:p-8">
          <div className="mb-5">
            <h2 className="text-lg font-medium text-white">Hover Row — All Variants</h2>
            <p className="text-sm text-[#8CA6BA] mt-1">
              Side-by-side hover preview verifying no outer rectangle, ring, or square appears around
              any variant on hover, focus, or click.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 p-5 rounded-2xl bg-[#020911] border border-white/[0.05]">
            <Button variant="shiny" tone="cyan" size="md" arrow className="is-hover">
              Shiny cyan
            </Button>
            <Button variant="shiny" tone="cyan" size="sm" arrow className="is-hover">
              Cyan sm
            </Button>
            <Button variant="shiny" tone="green" size="md" arrow className="is-hover">
              Shiny green
            </Button>
            <Button variant="shiny" tone="green" size="sm" arrow className="is-hover">
              Green sm
            </Button>
            <Button variant="cta" size="md" arrow className="is-hover">
              CTA hover
            </Button>
            <Button variant="text" size="md" arrow className="is-hover">
              Text hover
            </Button>
          </div>
        </section>

        <section className="mb-10 rounded-3xl border border-white/[0.08] bg-[#04101C]/70 p-6 sm:p-8">
          <div className="mb-5">
            <h2 className="text-lg font-medium text-white">Neon Running — Continuous (Viewport-Gated)</h2>
            <p className="text-sm text-[#8CA6BA] mt-1">
              Buttons that run their conic neon border continuously while visible in the viewport:
              the primary CTA button and the six service card &ldquo;Get a quote&rdquo; buttons (green tone).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 p-5 rounded-2xl bg-[#020911] border border-white/[0.05]">
            <div className="flex flex-col items-start gap-2">
              <span className="text-[11px] uppercase tracking-wider text-[#7A97AC]">
                CTA (.btn-cta)
              </span>
              <Button variant="cta" size="md" arrow>
                Let&apos;s talk
              </Button>
            </div>
            <div className="flex flex-col items-start gap-2">
              <span className="text-[11px] uppercase tracking-wider text-[#7A97AC]">
                Service Get a quote (.btn-shiny.is-running)
              </span>
              <Button variant="shiny" tone="green" size="sm" running>
                Get a quote
              </Button>
            </div>
            <div className="flex flex-col items-start gap-2">
              <span className="text-[11px] uppercase tracking-wider text-[#7A97AC]">
                Running Green (md)
              </span>
              <Button variant="shiny" tone="green" size="md" running arrow>
                Get a quote
              </Button>
            </div>
            <div className="flex flex-col items-start gap-2">
              <span className="text-[11px] uppercase tracking-wider text-[#7A97AC]">
                Running Cyan (sm)
              </span>
              <Button variant="shiny" tone="cyan" size="sm" running>
                Learn more
              </Button>
            </div>
          </div>
        </section>

        <div className="space-y-12">
          {VARIANTS.map((spec) => (
            <section
              key={spec.title}
              className="rounded-3xl border border-white/[0.08] bg-[#04101C]/70 p-6 sm:p-8"
            >
              <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h2 className="text-lg font-medium text-white">{spec.title}</h2>
                  <p className="text-sm text-[#8CA6BA] mt-1">{spec.subtitle}</p>
                </div>
                <span className="text-xs text-[#6F8FA6] shrink-0">{spec.sizeNote}</span>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#6F8FA6] mb-3">
                    Normal — &lt;button&gt;
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    {STATES.map((state) => (
                      <div
                        key={`md-${state.label}`}
                        className="flex flex-col items-start gap-3 p-4 rounded-2xl bg-[#020911] border border-white/[0.05]"
                      >
                        <span className="text-[11px] uppercase tracking-wider text-[#7A97AC]">
                          {state.label}
                        </span>
                        <Button
                          variant={spec.variant}
                          tone={spec.tone}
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
                    Small (36px) — &lt;button&gt;
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    {STATES.map((state) => (
                      <div
                        key={`sm-${state.label}`}
                        className="flex flex-col items-start gap-3 p-4 rounded-2xl bg-[#020911] border border-white/[0.05]"
                      >
                        <span className="text-[11px] uppercase tracking-wider text-[#7A97AC]">
                          {state.label}
                        </span>
                        <Button
                          variant={spec.variant}
                          tone={spec.tone}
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
                    As &lt;a&gt; Link &amp; Without Arrow
                  </p>
                  <div className="flex flex-wrap items-center gap-5 p-4 rounded-2xl bg-[#020911] border border-white/[0.05]">
                    <Button
                      variant={spec.variant}
                      tone={spec.tone}
                      size="md"
                      arrow={spec.arrow}
                      href="#preview"
                      onClick={(e) => e.preventDefault()}
                    >
                      As link (md)
                    </Button>
                    <Button
                      variant={spec.variant}
                      tone={spec.tone}
                      size="sm"
                      arrow={spec.arrow}
                      href="#preview"
                      onClick={(e) => e.preventDefault()}
                    >
                      As link (sm)
                    </Button>
                    <Button
                      variant={spec.variant}
                      tone={spec.tone}
                      size="md"
                      arrow={spec.arrow}
                      href="#preview"
                      className="is-hover"
                      onClick={(e) => e.preventDefault()}
                    >
                      Link hover
                    </Button>
                    <Button
                      variant={spec.variant}
                      tone={spec.tone}
                      size="md"
                      arrow={false}
                    >
                      No arrow
                    </Button>
                    <Button
                      variant={spec.variant}
                      tone={spec.tone}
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
