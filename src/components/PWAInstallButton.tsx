import { useState } from 'react';
import { Download } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        onClick={() => void install()}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-lime-accent)] text-[var(--color-ink)] text-xs font-semibold hover:bg-[var(--color-lime-bright)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        <Download className="w-3.5 h-3.5" />
        Install App
      </button>
    );
  }

  return (
    <>
      <button
        onClick={() => setShowGuide(true)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--color-line)] bg-white text-[var(--color-ink)] text-xs font-semibold hover:bg-[var(--color-surface)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        <Download className="w-3.5 h-3.5" />
        {isIOS ? 'Add to iPhone' : 'Add to Phone'}
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-white border border-[var(--color-line)] p-6 space-y-4 shadow-xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-bold text-[var(--color-ink)]">
              {isIOS ? 'Add Parhai to iPhone / iPad' : 'Add Parhai to your Phone'}
            </h3>
            {isIOS ? (
              <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                1. Open the <strong>https://</strong> link in <strong>Safari</strong>.<br />
                2. Tap the <strong>Share</strong> icon in the toolbar.<br />
                3. Tap <strong>Add to Home Screen</strong>.
              </p>
            ) : (
              <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                1. Open the <strong>https://</strong> link in <strong>Chrome</strong> (not inside WhatsApp or another in-app browser).<br />
                2. Tap the <strong>⋮ Menu</strong> button at the top right.<br />
                3. Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.
              </p>
            )}
            <button
              onClick={() => setShowGuide(false)}
              className="w-full rounded-lg bg-[var(--color-lime-accent)] py-2 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-lime-bright)] cursor-pointer"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
