import { useEffect, useRef, useState } from 'react';
import { Crown, LogOut, ShieldCheck } from 'lucide-react';
import { User } from 'firebase/auth';
import { AppView } from '../types';

interface TopBarProps {
  currentView: AppView;
  user: User | null;
  authReady: boolean;
  isOrganiser: boolean;
  isFreePlus?: boolean;
  isPlusMember: boolean;
  onNavigate: (view: AppView) => void;
  onSignIn: () => void;
  onSignOut: () => void;
}

const NAV_LINKS: { id: AppView; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'classes', label: 'Classes' },
  { id: 'textbooks', label: 'Textbooks' },
  { id: 'videos', label: 'Videos' },
  { id: 'doubts', label: 'AI Doubts' },
];

export function TopBar({
  currentView,
  user,
  authReady,
  isOrganiser,
  isFreePlus,
  isPlusMember,
  onNavigate,
  onSignIn,
  onSignOut,
}: TopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const firstName = user?.displayName?.split(' ')[0] || 'Account';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[var(--color-line)] no-print">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single text element wordmark */}
        <button
          onClick={() => onNavigate('home')}
          className="font-[var(--font-display)] text-xl font-bold tracking-tight text-[var(--color-ink)] hover:text-[var(--color-lime-deep)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Parhai
        </button>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--color-ink-muted)]"
        >
          {NAV_LINKS.map((link) => {
            const active =
              currentView === link.id ||
              (link.id === 'classes' && currentView === 'subject');
            return (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
                  active
                    ? 'text-[var(--color-ink)] border-[var(--color-lime-accent)]'
                    : 'border-transparent hover:text-[var(--color-ink)]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 compact primary action / Google Account menu */}
        <div ref={menuRef} className="relative shrink-0">
          {!authReady ? (
            <div className="h-9 w-24 rounded-lg bg-[var(--color-surface-alt)]" />
          ) : !user ? (
            <button
              onClick={onSignIn}
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-[var(--color-lime-accent)] text-[var(--color-ink)] hover:bg-[var(--color-lime-bright)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sign in
            </button>
          ) : (
            <>
              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isOrganiser
                    ? 'bg-[var(--color-ink)] text-white border-[var(--color-ink)]'
                    : isPlusMember
                    ? 'bg-[var(--color-lime-wash)] text-[var(--color-ink)] border-[var(--color-lime-accent)]'
                    : 'bg-white text-[var(--color-ink)] border-[var(--color-line)] hover:bg-[var(--color-surface)]'
                }`}
              >
                {isOrganiser ? (
                  <ShieldCheck className="w-4 h-4 text-[var(--color-lime-bright)] shrink-0" />
                ) : isPlusMember ? (
                  <Crown className="w-4 h-4 text-[var(--color-lime-deep)] shrink-0" />
                ) : null}
                <span>{isOrganiser ? 'Organiser' : firstName}</span>
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-60 bg-white border border-[var(--color-line)] rounded-xl shadow-[0_14px_34px_-12px_rgba(20,33,18,0.2)] overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-[var(--color-line)] bg-[var(--color-surface)]">
                    <div className="text-sm font-semibold text-[var(--color-ink)] truncate">
                      {user.displayName || 'Student'}
                    </div>
                    <div className="text-xs text-[var(--color-ink-muted)] truncate">
                      {user.email}
                    </div>
                    {isOrganiser ? (
                      <div className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--color-lime-darker)]">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Organiser · Full Free Access
                      </div>
                    ) : isFreePlus ? (
                      <div className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--color-lime-darker)]">
                        <Crown className="w-3.5 h-3.5" />
                        Complimentary Parhai Plus
                      </div>
                    ) : null}
                  </div>
                  <div className="py-1.5 text-sm">
                    <button
                      onClick={() => {
                        setMenuOpen(false);
                        onNavigate('saved');
                      }}
                      className="w-full text-left px-4 py-2 text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface)] hover:text-[var(--color-ink)] cursor-pointer"
                    >
                      Saved & Progress
                    </button>
                    <button
                      onClick={() => {
                        setMenuOpen(false);
                        onNavigate('membership');
                      }}
                      className="w-full text-left px-4 py-2 text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface)] hover:text-[var(--color-ink)] cursor-pointer"
                    >
                      {isOrganiser
                        ? 'Membership (Organiser Free)'
                        : isFreePlus
                        ? 'Membership (Plus Free)'
                        : isPlusMember
                        ? 'Manage Parhai Plus'
                        : 'Upgrade to Parhai Plus'}
                    </button>
                    <button
                      onClick={() => {
                        setMenuOpen(false);
                        onSignOut();
                      }}
                      className="w-full text-left px-4 py-2 text-red-700 hover:bg-red-50 flex items-center gap-2 cursor-pointer border-t border-[var(--color-line)] mt-1 pt-2"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  );
}
