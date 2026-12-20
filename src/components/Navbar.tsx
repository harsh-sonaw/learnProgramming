import React from 'react';
import { Flame, Moon, Smartphone, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NAV_ITEMS, PAGE_SECTION, SECTION_HOME, TAB_PAGES } from '../utils/routes';
import { GoogleAuthButton } from './GoogleAuthButton';

/**
 * One row, five destinations, plus the account link. Secondary pages are
 * reached from within their section rather than from more top-level tabs.
 */
export const Navbar: React.FC = () => {
  const { user, activeTab, theme, toggleTheme } = useApp();
  const section = PAGE_SECTION[activeTab];
  const [showAppModal, setShowAppModal] = React.useState(false);

  return (
    <header className="liquid-navbar sticky top-0 z-40 transition-all">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 pt-3.5 sm:px-8">
        <a href={TAB_PAGES.tracks} className="group flex items-center gap-1.5 text-white">
          <span className="text-base font-bold tracking-tight text-white group-hover:text-emerald-300 transition-colors">devpulse</span>
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(37,99,235,0.55)] dark:shadow-[0_0_8px_rgba(52,211,153,0.9)]"></span>
        </a>

        <div className="flex items-center gap-2">
          <GoogleAuthButton />

          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-300 transition-all hover:border-slate-700 hover:text-white shadow-sm"
            aria-label={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4 text-indigo-500" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowAppModal(true)}
            className="flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20 shadow-sm cursor-pointer"
            aria-label="Download Android App APK"
            title="Download Android App APK"
          >
            <Smartphone className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span className="hidden sm:inline">Get App (APK)</span>
          </button>
          <a
            href={TAB_PAGES.streak}
            className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1.5 text-xs text-slate-300 transition-colors hover:border-slate-700 hover:text-white"
            aria-label={`${user.streak} day streak — view streak details`}
          >
            <Flame className="h-4 w-4 text-amber-400 fill-amber-400/20" aria-hidden="true" />
            <span className="font-mono font-semibold text-slate-200">{user.streak}</span>
            <span className="hidden sm:inline text-slate-400">day streak</span>
          </a>
          <a
            href={TAB_PAGES.profile}
            className="ml-1 flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 py-1 pl-1 pr-2.5 transition-colors hover:border-slate-700 hover:bg-slate-900"
            aria-label="Open your profile"
          >
            {user.avatarUrl ? (
              <img src={user.avatarUrl} alt={user.displayName} className="h-6 w-6 rounded-full object-cover border border-emerald-500/30" />
            ) : (
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-xs font-bold text-emerald-300 border border-emerald-500/30">
                {user.displayName.charAt(0).toUpperCase()}
              </span>
            )}
            <span className="hidden text-xs font-medium text-slate-200 sm:inline">{user.displayName}</span>
          </a>
        </div>
      </div>

      <nav
        aria-label="Main"
        className="mx-auto flex min-h-11 max-w-6xl snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain px-4 [scrollbar-width:none] sm:gap-7 sm:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {NAV_ITEMS.map(item => {
          const selected = section === item;
          return (
            <a
              key={item}
              href={SECTION_HOME[item]}
              aria-current={selected ? 'page' : undefined}
              className={`min-h-11 shrink-0 snap-start border-b-2 pb-2.5 pt-3 text-xs sm:text-sm font-medium transition-all ${
                selected
                  ? 'border-emerald-400 text-emerald-300 font-semibold'
                  : 'border-transparent text-slate-400 hover:border-slate-700 hover:text-slate-100'
              }`}
            >
              {item}
            </a>
          );
        })}
      </nav>

      {showAppModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl text-slate-100">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Smartphone className="h-5 w-5 text-emerald-400" />
                <h3 className="text-base font-bold text-white">DevPulse Android App & APK</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAppModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs leading-5 text-slate-300">
              <p>
                DevPulse is fully integrated with <strong className="text-white">Capacitor</strong> for native Android and desktop performance.
              </p>
              <div className="rounded-xl border border-slate-800 bg-slate-950 p-3 font-mono text-[11px] text-emerald-300">
                # Build release APK:<br/>
                npm run build<br/>
                npx cap sync android<br/>
                cd android && ./gradlew assembleDebug
              </div>
              <p>
                Alternatively, install instantly as a Progressive Web App (PWA) by tapping <strong className="text-white">"Add to Home Screen"</strong> in your mobile browser settings.
              </p>
            </div>
            <div className="mt-6 flex justify-end gap-2 border-t border-slate-800 pt-4">
              <button
                type="button"
                onClick={() => setShowAppModal(false)}
                className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400 shadow-sm"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
