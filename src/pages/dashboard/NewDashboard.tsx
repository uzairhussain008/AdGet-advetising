import React, { useState } from 'react';
import { Check, CheckCircle2, ExternalLink, MessageSquare, RotateCcw } from 'lucide-react';
import PortalShell from '@/components/dashboard/PortalShell';
import {
  demoApprovalItems,
  demoMonthlyProgress,
  demoPortalProfile,
} from '@/data/demoPortal';

interface LocalDecision {
  status: 'pending' | 'approved' | 'changes-requested';
  note?: string;
}

const NewDashboard: React.FC = () => {
  const [decisions, setDecisions] = useState<Record<string, LocalDecision>>({});
  const [openCommentId, setOpenCommentId] = useState<string | null>(null);
  const [draftNotes, setDraftNotes] = useState<Record<string, string>>({});

  const handleApprove = (id: string) => {
    setDecisions((prev) => ({
      ...prev,
      [id]: { status: 'approved' },
    }));
    if (openCommentId === id) {
      setOpenCommentId(null);
    }
  };

  const handleOpenChanges = (id: string) => {
    setOpenCommentId((prev) => (prev === id ? null : id));
  };

  const handleSubmitChanges = (e: React.FormEvent, id: string) => {
    e.preventDefault();
    const note = (draftNotes[id] || '').trim();
    if (!note) return;
    setDecisions((prev) => ({
      ...prev,
      [id]: { status: 'changes-requested', note },
    }));
    setOpenCommentId(null);
  };

  const handleResetDemo = (id: string) => {
    setDecisions((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setOpenCommentId(null);
  };

  const currentStageIdx = demoMonthlyProgress.website.stages.indexOf(
    demoMonthlyProgress.website.currentStage
  );

  return (
    <PortalShell>
      <div className="space-y-8">
        {/* Greeting + Plan chip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-brand-cyan/15">
          <div>
            <p className="text-xs font-medium tracking-wider text-brand-cyan mb-1">
              Client portal (preview)
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Hi, {demoPortalProfile.greetingName}
            </h1>
            <p className="text-sm text-brand-mist mt-1">
              {demoPortalProfile.disclaimer}
            </p>
          </div>

          <span className="self-start sm:self-center inline-flex items-center px-3.5 py-1.5 rounded-full bg-brand-navy border border-brand-cyan/35 text-sm font-medium text-brand-cyan whitespace-nowrap">
            {demoPortalProfile.planLabel}
          </span>
        </div>

        {/* Three Progress Cards */}
        <section aria-label="Monthly progress">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Posts */}
            <div className="glass-card rounded-2xl p-6 border border-brand-cyan/20">
              <div className="flex items-baseline justify-between gap-2 mb-3">
                <h2 className="text-base font-bold text-white">
                  {demoMonthlyProgress.posts.title}
                </h2>
                <span className="text-lg font-bold text-brand-cyan tabular-nums">
                  {demoMonthlyProgress.posts.caption}
                </span>
              </div>
              <div
                className="w-full h-2.5 rounded-full bg-brand-abyss border border-brand-cyan/20 overflow-hidden"
                role="progressbar"
                aria-valuenow={demoMonthlyProgress.posts.completed}
                aria-valuemin={0}
                aria-valuemax={demoMonthlyProgress.posts.total}
                aria-label="Posts completed this month"
              >
                <div
                  className="h-full rounded-full bg-brand-gradient"
                  style={{ width: `${demoMonthlyProgress.posts.percentage}%` }}
                />
              </div>
              <p className="text-xs text-brand-mist mt-3">
                Scheduled &amp; in review for this monthly cycle
              </p>
            </div>

            {/* Reels */}
            <div className="glass-card rounded-2xl p-6 border border-brand-cyan/20">
              <div className="flex items-baseline justify-between gap-2 mb-3">
                <h2 className="text-base font-bold text-white">
                  {demoMonthlyProgress.reels.title}
                </h2>
                <span className="text-lg font-bold text-brand-cyan tabular-nums">
                  {demoMonthlyProgress.reels.caption}
                </span>
              </div>
              <div
                className="w-full h-2.5 rounded-full bg-brand-abyss border border-brand-cyan/20 overflow-hidden"
                role="progressbar"
                aria-valuenow={demoMonthlyProgress.reels.completed}
                aria-valuemin={0}
                aria-valuemax={demoMonthlyProgress.reels.total}
                aria-label="Reels completed this month"
              >
                <div
                  className="h-full rounded-full bg-brand-gradient"
                  style={{ width: `${demoMonthlyProgress.reels.percentage}%` }}
                />
              </div>
              <p className="text-xs text-brand-mist mt-3">
                Edited from client-provided clips
              </p>
            </div>

            {/* Website Stages */}
            <div className="glass-card rounded-2xl p-6 border border-brand-cyan/20">
              <div className="flex items-baseline justify-between gap-2 mb-4">
                <h2 className="text-base font-bold text-white">
                  {demoMonthlyProgress.website.title}
                </h2>
                <span className="text-xs font-semibold text-brand-cyan">
                  Stage: {demoMonthlyProgress.website.currentStage}
                </span>
              </div>
              <ol className="flex items-center justify-between gap-1.5" aria-label="Website stages">
                {demoMonthlyProgress.website.stages.map((stage, index) => {
                  const isCurrent = stage === demoMonthlyProgress.website.currentStage;
                  const isCompleted = index < currentStageIdx;
                  return (
                    <li key={stage} className="flex-1 text-center">
                      <div
                        className={`py-1.5 px-1 rounded-lg text-[11px] sm:text-xs font-semibold border transition-colors ${
                          isCurrent
                            ? 'bg-brand-cyan text-brand-abyss border-brand-cyan shadow-[0_0_14px_rgba(63,214,255,0.35)]'
                            : isCompleted
                            ? 'bg-brand-cobalt/50 text-white border-brand-cyan/30'
                            : 'bg-brand-abyss/70 text-brand-mist border-white/10'
                        }`}
                        aria-current={isCurrent ? 'step' : undefined}
                      >
                        {stage}
                      </div>
                    </li>
                  );
                })}
              </ol>
              <p className="text-xs text-brand-mist mt-3">
                Current milestone highlighted
              </p>
            </div>
          </div>
        </section>

        {/* Prominent Card: 2 things need your OK */}
        <section
          aria-labelledby="needs-approval-heading"
          className="gradient-border-card rounded-2xl p-6 sm:p-8 shadow-[0_0_32px_rgba(63,214,255,0.14)]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-4 border-b border-brand-cyan/15">
            <div>
              <h2 id="needs-approval-heading" className="text-xl sm:text-2xl font-bold text-white">
                2 things need your OK
              </h2>
              <p className="text-sm text-brand-mist mt-1">
                Review sample drafts below and test Approve or Request changes.
              </p>
            </div>
            <span className="text-xs font-medium text-brand-cyan">
              {demoPortalProfile.disclaimer}
            </span>
          </div>

          <div className="space-y-5">
            {demoApprovalItems.map((item) => {
              const decision = decisions[item.id];
              const isCommenting = openCommentId === item.id;
              const draftText = draftNotes[item.id] || '';

              return (
                <article
                  key={item.id}
                  className="rounded-xl bg-brand-abyss/80 border border-brand-cyan/20 p-5 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-brand-mist">
                        <span className="font-semibold text-brand-cyan">{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.dueDateLabel}</span>
                      </div>
                      <h3 className="text-lg font-bold text-white">{item.title}</h3>
                      <p className="text-sm text-brand-mist">{item.summary}</p>
                    </div>

                    <a
                      href={item.previewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cyan hover:text-white transition-colors shrink-0 py-1"
                    >
                      <span>{item.previewLabel}</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </div>

                  {decision && decision.status !== 'pending' ? (
                    <div className="rounded-xl bg-brand-navy/80 border border-brand-cyan/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-2.5 text-sm">
                        <CheckCircle2
                          size={18}
                          className="text-brand-cyan mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-semibold text-white">
                            {decision.status === 'approved'
                              ? 'Approved (local demo state)'
                              : 'Changes requested (local demo state)'}
                          </p>
                          {decision.note && (
                            <p className="text-brand-mist mt-1">Note: &ldquo;{decision.note}&rdquo;</p>
                          )}
                          <p className="text-xs text-brand-mist mt-1">
                            {demoPortalProfile.disclaimer}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleResetDemo(item.id)}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full border border-brand-cyan/35 text-xs font-semibold text-white hover:border-brand-cyan transition-colors shrink-0"
                      >
                        <RotateCcw size={13} aria-hidden="true" />
                        <span>Reset demo item</span>
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row gap-3">
                        <button
                          type="button"
                          onClick={() => handleApprove(item.id)}
                          className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full sm:w-auto px-6 py-2.5 rounded-full bg-brand-cyan hover:bg-[#6BE2FF] text-brand-abyss font-semibold text-sm transition-colors"
                        >
                          <Check size={16} aria-hidden="true" />
                          <span>Approve</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleOpenChanges(item.id)}
                          aria-expanded={isCommenting}
                          className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full sm:w-auto px-6 py-2.5 rounded-full border border-brand-cyan/45 bg-brand-navy/60 hover:bg-brand-navy text-white font-semibold text-sm transition-colors"
                        >
                          <MessageSquare size={16} className="text-brand-cyan" aria-hidden="true" />
                          <span>Request changes</span>
                        </button>
                      </div>

                      {isCommenting && (
                        <form
                          onSubmit={(e) => handleSubmitChanges(e, item.id)}
                          className="space-y-3 pt-2 border-t border-brand-cyan/15"
                        >
                          <label
                            htmlFor={`comment-${item.id}`}
                            className="block text-sm font-medium text-white"
                          >
                            What would you like adjusted?
                          </label>
                          <textarea
                            id={`comment-${item.id}`}
                            value={draftText}
                            onChange={(e) =>
                              setDraftNotes((prev) => ({ ...prev, [item.id]: e.target.value }))
                            }
                            placeholder="Write your revision note (demo only, not saved)..."
                            required
                            className="w-full min-h-[96px] rounded-xl bg-brand-navy border border-brand-cyan/30 px-4 py-3 text-sm text-white placeholder:text-brand-mist/60 focus:border-brand-cyan focus:outline-none"
                          />
                          <div className="flex flex-wrap items-center gap-3">
                            <button
                              type="submit"
                              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full bg-brand-cyan hover:bg-[#6BE2FF] text-brand-abyss font-semibold text-sm transition-colors"
                            >
                              Send note
                            </button>
                            <button
                              type="button"
                              onClick={() => setOpenCommentId(null)}
                              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full border border-white/15 text-brand-mist hover:text-white text-sm font-medium transition-colors"
                            >
                              Cancel
                            </button>
                            <span className="text-xs text-brand-mist">
                              {demoPortalProfile.disclaimer}
                            </span>
                          </div>
                        </form>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </PortalShell>
  );
};

export default NewDashboard;