import { Check, Lock, MessageSquare, PlayCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { User } from 'firebase/auth';
import { MembershipPlan } from '../types';

interface MembershipViewProps {
  user: User | null;
  isOrganiser: boolean;
  isFreePlus?: boolean;
  currentPlan: MembershipPlan;
  activatedAt?: number;
  onSelectPlan: (plan: MembershipPlan) => void;
  onSignIn: () => void;
  onOpenDoubts: () => void;
  onOpenVideos: () => void;
}

const PLANS: {
  id: MembershipPlan;
  name: string;
  price: string;
  cadence: string;
  tagline: string;
  highlight?: boolean;
  features: string[];
}[] = [
  {
    id: 'free',
    name: 'Free Learner',
    price: '₹0',
    cadence: 'forever',
    tagline: 'All NCERT reading material and practice checks, open to every student.',
    features: [
      'Complete Class 6–10 revision notes',
      'Full NCERT textbook chapters & solutions',
      'Quick Practice Check MCQ quizzes',
      'Bookmarks & local study progress',
    ],
  },
  {
    id: 'monthly',
    name: 'Parhai Plus Monthly',
    price: '₹29',
    cadence: 'per month',
    tagline: 'Flexible monthly unlock for video lectures and 1-on-1 AI doubts.',
    highlight: true,
    features: [
      'Everything in Free Learner',
      'Unlimited 1-on-1 AI Doubt Solver',
      'All Class 6–10 Video Lessons unlocked',
      'Step-by-step NCERT doubt explanations',
    ],
  },
  {
    id: 'annual',
    name: 'Parhai Plus Annual',
    price: '₹599',
    cadence: 'per year',
    tagline: 'Full academic year access across every chapter, video, and AI doubt.',
    features: [
      'Everything in Parhai Plus Monthly',
      'Uninterrupted exam-season access all year',
      'Unlimited 1-on-1 AI Doubt Solver',
      'All Class 6–10 Video Lessons unlocked',
    ],
  },
];

export function MembershipView({
  user,
  isOrganiser,
  isFreePlus,
  currentPlan,
  activatedAt,
  onSelectPlan,
  onSignIn,
  onOpenDoubts,
  onOpenVideos,
}: MembershipViewProps) {
  const isPlus = currentPlan === 'monthly' || currentPlan === 'annual';
  const activeDate = activatedAt
    ? new Date(activatedAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : null;

  return (
    <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-12 space-y-12">
      <div className="max-w-2xl space-y-3">
        <div className="text-xs font-medium text-[var(--color-lime-deep)]">
          Parhai Plus Membership
        </div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[var(--color-ink)]">
          Unlock Video Lessons & 1-on-1 AI Doubts
        </h1>
        <p className="text-[var(--color-ink-secondary)] leading-relaxed">
          All NCERT chapter notes, textbooks, and quizzes stay free forever. Upgrade to Parhai Plus for ₹29/month or ₹599/year to unlock every video lecture and ask unlimited 1-on-1 AI doubts.
        </p>
      </div>

      {isOrganiser ? (
        <div className="p-6 rounded-xl bg-[var(--color-ink)] text-white flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-lime-bright)]">
              <ShieldCheck className="w-4 h-4" />
              Organiser Tag Active — Full Free Access
            </div>
            <p className="text-xs text-white/80">
              Signed in as {user?.email}. Every video lesson and unlimited 1-on-1 AI doubts are unlocked free with your Organiser role.
            </p>
          </div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              onClick={onOpenDoubts}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg bg-[var(--color-lime-accent)] text-[var(--color-ink)] hover:bg-[var(--color-lime-bright)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <MessageSquare className="w-4 h-4" />
              Open AI Doubts
            </button>
            <button
              onClick={onOpenVideos}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <PlayCircle className="w-4 h-4" />
              Watch Videos
            </button>
          </div>
        </div>
      ) : isFreePlus ? (
        <div className="p-6 rounded-xl bg-[var(--color-lime-wash)] border border-[var(--color-lime-accent)] flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-ink)]">
              <Sparkles className="w-4 h-4 text-[var(--color-lime-deep)]" />
              Complimentary Parhai Plus Active — Full Free Access
            </div>
            <p className="text-xs text-[var(--color-ink-secondary)]">
              Signed in as {user?.email}. All Class 6–10 video lessons and unlimited 1-on-1 AI doubts are unlocked free for your verified account.
            </p>
          </div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              onClick={onOpenDoubts}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg bg-[var(--color-ink)] text-white hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
            >
              <MessageSquare className="w-4 h-4" />
              Open AI Doubts
            </button>
            <button
              onClick={onOpenVideos}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg bg-white border border-[var(--color-line)] text-[var(--color-ink)] hover:bg-[var(--color-surface)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <PlayCircle className="w-4 h-4" />
              Watch Videos
            </button>
          </div>
        </div>
      ) : isPlus ? (
        <div className="p-6 rounded-xl bg-[var(--color-lime-wash)] border border-[#cfe5ad] flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1">
            <div className="text-sm font-semibold text-[var(--color-ink)]">
              Active plan:{' '}
              {currentPlan === 'annual'
                ? 'Parhai Plus Annual (₹599/year)'
                : 'Parhai Plus Monthly (₹29/month)'}
            </div>
            <p className="text-xs text-[var(--color-ink-secondary)]">
              All video lectures and 1-on-1 AI doubts are unlocked
              {activeDate ? ` · Activated ${activeDate}` : ''}.
            </p>
          </div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              onClick={onOpenDoubts}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg bg-[var(--color-ink)] text-white hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
            >
              <MessageSquare className="w-4 h-4" />
              Open AI Doubts
            </button>
            <button
              onClick={onOpenVideos}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg bg-white border border-[var(--color-line)] text-[var(--color-ink)] hover:bg-[var(--color-surface)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <PlayCircle className="w-4 h-4" />
              Watch Videos
            </button>
          </div>
        </div>
      ) : !user ? (
        <div className="p-5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-line)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-0.5">
            <div className="text-sm font-semibold text-[var(--color-ink)]">
              Have a Plus or Organiser account, or want synced progress?
            </div>
            <p className="text-xs text-[var(--color-ink-secondary)]">
              Sign in with Google to sync bookmarks and unlock free Parhai Plus or Organiser access automatically if assigned to your email.
            </p>
          </div>
          <button
            onClick={onSignIn}
            className="px-4 py-2 text-sm font-semibold rounded-lg bg-[var(--color-ink)] text-white hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
          >
            Sign in with Google
          </button>
        </div>
      ) : null}

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {PLANS.map((plan) => {
          const isCurrent = currentPlan === plan.id;
          return (
            <div
              key={plan.id}
              className={`rounded-xl p-6 flex flex-col justify-between gap-6 border transition-colors ${
                plan.highlight
                  ? 'bg-white border-[var(--color-lime-deep)] shadow-[0_12px_30px_-18px_rgba(63,98,18,0.35)]'
                  : 'bg-[var(--color-surface)] border-[var(--color-line)]'
              }`}
            >
              <div className="space-y-5">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-lg font-bold text-[var(--color-ink)]">{plan.name}</h2>
                    {plan.highlight && (
                      <span className="text-xs font-semibold text-[var(--color-lime-deep)] inline-flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" /> Popular
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                    {plan.tagline}
                  </p>
                </div>

                <div className="pb-5 border-b border-[var(--color-line)] flex items-baseline gap-2">
                  <span className="font-[var(--font-display)] text-4xl font-bold tracking-tight text-[var(--color-ink)] tabular-nums">
                    {plan.price}
                  </span>
                  <span className="text-sm text-[var(--color-ink-muted)]">{plan.cadence}</span>
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-[var(--color-ink-secondary)]"
                    >
                      <Check className="w-4 h-4 text-[var(--color-lime-deep)] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onSelectPlan(plan.id)}
                disabled={isCurrent}
                className={`w-full py-2.5 px-4 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  isCurrent
                    ? 'bg-[var(--color-surface-alt)] text-[var(--color-ink-muted)] cursor-default'
                    : plan.id === 'free'
                    ? 'bg-white border border-[var(--color-line)] text-[var(--color-ink)] hover:bg-[var(--color-surface-alt)] cursor-pointer'
                    : 'bg-[var(--color-lime-accent)] text-[var(--color-ink)] hover:bg-[var(--color-lime-bright)] cursor-pointer'
                }`}
              >
                {isCurrent
                  ? 'Current Plan'
                  : plan.id === 'free'
                  ? 'Switch to Free'
                  : plan.id === 'monthly'
                  ? 'Activate ₹29 / month'
                  : 'Activate ₹599 / year'}
              </button>
            </div>
          );
        })}
      </div>

      {/* What Plus Unlocks & Transparent Preview Note */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[var(--color-line)]">
        <div className="space-y-2">
          <h3 className="text-base font-semibold text-[var(--color-ink)] inline-flex items-center gap-2">
            <Lock className="w-4 h-4 text-[var(--color-lime-deep)]" />
            Free vs Parhai Plus
          </h3>
          <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
            Every chapter’s notes, NCERT textbook pages, worked examples, exercises, and quick quizzes remain 100% free. Parhai Plus unlocks the interactive Video Lesson player and the 1-on-1 AI Doubt Solver across all Class 6 to Class 10 subjects.
          </p>
        </div>
        <div className="space-y-2">
          <h3 className="text-base font-semibold text-[var(--color-ink)]">
            Preview Activation Notice
          </h3>
          <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
            No real payment gateway is connected in this preview, so activating Monthly (₹29/month) or Annual (₹599/year) toggles Parhai Plus access locally in your browser without charging any card or UPI account. You can switch back to Free anytime.
          </p>
        </div>
      </div>
    </div>
  );
}
