import { BookOpen, MessageSquare, PlayCircle, ShieldCheck } from 'lucide-react';
import { ClassLevel, SubjectData } from '../types';
import { NcertHeroShelf } from './NcertBookCover';
import { PWAInstallButton } from './PWAInstallButton';

interface SignInGateProps {
  classLevel: ClassLevel;
  subjects: SubjectData[];
  signingIn: boolean;
  error: string | null;
  onSignIn: () => void;
  onContinueAsGuest: () => void;
}

export function SignInGate({
  classLevel,
  subjects,
  signingIn,
  error,
  onSignIn,
  onContinueAsGuest,
}: SignInGateProps) {
  return (
    <div className="min-h-screen bg-white text-[var(--color-ink)] flex flex-col">
      <header className="h-16 border-b border-[var(--color-line)] bg-white/95 backdrop-blur-sm">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 h-full flex items-center justify-between">
          <div className="font-[var(--font-display)] text-xl font-bold tracking-tight text-[var(--color-ink)]">
            Parhai
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-[var(--color-ink-muted)] hidden sm:inline">
              NCERT Class 6–10
            </span>
            <PWAInstallButton />
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-10 md:py-16 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left column: clear Google Sign-In prompt */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <div className="text-xs font-semibold text-[var(--color-lime-deep)] tracking-wide">
                  Sign in to continue
                </div>
                <h1 className="text-[clamp(2rem,3.6vw,3.15rem)] font-bold tracking-[-0.025em] leading-[1.08] text-[var(--color-ink)]">
                  Your NCERT study library, synced across devices.
                </h1>
                <p className="text-base text-[var(--color-ink-secondary)] leading-relaxed max-w-[48ch]">
                  Sign in with your Google account to save chapters, track progress across Class 6 to Class 10, and unlock any assigned Parhai Plus or Organiser access automatically.
                </p>
              </div>

              <div className="space-y-3 max-w-md pt-1">
                <button
                  onClick={onSignIn}
                  disabled={signingIn}
                  className="w-full inline-flex items-center justify-center gap-3 px-5 py-3.5 rounded-xl bg-[var(--color-lime-accent)] text-[var(--color-ink)] font-semibold text-sm hover:bg-[var(--color-lime-bright)] disabled:opacity-60 disabled:cursor-wait transition-colors shadow-xs cursor-pointer"
                >
                  <svg
                    className="w-5 h-5 shrink-0"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fill="#142112"
                      d="M21.8 12.23c0-.68-.06-1.36-.18-2.02H12v3.83h5.5a4.7 4.7 0 0 1-2.04 3.09v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.46Z"
                    />
                    <path
                      fill="#142112"
                      fillOpacity="0.82"
                      d="M12 22c2.76 0 5.07-.91 6.76-2.47l-3.3-2.56c-.91.61-2.09.98-3.46.98-2.66 0-4.91-1.8-5.71-4.21H2.88v2.64A10 10 0 0 0 12 22Z"
                    />
                    <path
                      fill="#142112"
                      fillOpacity="0.65"
                      d="M6.29 13.74A6 6 0 0 1 5.98 12c0-.6.11-1.19.31-1.74V7.62H2.88A10 10 0 0 0 2 12c0 1.61.39 3.14 1.08 4.38l3.21-2.64Z"
                    />
                    <path
                      fill="#142112"
                      fillOpacity="0.9"
                      d="M12 6.05c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.07 2.99 14.76 2 12 2A10 10 0 0 0 2.88 7.62l3.41 2.64c.8-2.41 3.05-4.21 5.71-4.21Z"
                    />
                  </svg>
                  <span>{signingIn ? 'Opening Google Sign-In...' : 'Sign in with Google'}</span>
                </button>

                {error && (
                  <div className="px-4 py-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 leading-relaxed">
                    {error}
                  </div>
                )}

                <button
                  onClick={onContinueAsGuest}
                  className="w-full py-2.5 text-xs font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
                >
                  Browse as guest (read-only notes & PDF textbooks)
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-[var(--color-line)] text-xs text-[var(--color-ink-secondary)]">
                <div className="flex items-start gap-2">
                  <BookOpen className="w-4 h-4 text-[var(--color-lime-deep)] shrink-0 mt-0.5" />
                  <span>Full notes & A4 PDF textbooks</span>
                </div>
                <div className="flex items-start gap-2">
                  <PlayCircle className="w-4 h-4 text-[var(--color-lime-deep)] shrink-0 mt-0.5" />
                  <span>Plus video lectures unlocked</span>
                </div>
                <div className="flex items-start gap-2">
                  <MessageSquare className="w-4 h-4 text-[var(--color-lime-deep)] shrink-0 mt-0.5" />
                  <span>1-on-1 AI doubt solver</span>
                </div>
              </div>
            </div>

            {/* Right column: NCERT book cover preview */}
            <div className="lg:col-span-6">
              <div className="space-y-3">
                <NcertHeroShelf
                  classLevel={classLevel}
                  subjects={subjects}
                  onOpenTextbook={() => onSignIn()}
                />
                <div className="flex items-center gap-2 text-xs text-[var(--color-ink-muted)] px-1">
                  <ShieldCheck className="w-4 h-4 text-[var(--color-lime-deep)] shrink-0" />
                  <span>Verified Google account required to activate Parhai Plus or Organiser tags.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
