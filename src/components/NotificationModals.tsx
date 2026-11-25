import React, { useState, useEffect } from 'react';
import { Award, Bell, CheckCircle2, Clock, Volume2, X, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TAB_PAGES } from '../utils/routes';

const THREE_HOURS_MS = 3 * 60 * 60 * 1000;
const ONE_HOUR_MS = 60 * 60 * 1000;

/** Transient notifications & hourly study goal reminder. */
export const NotificationModals: React.FC = () => {
  const {
    badgeNotification,
    dismissBadgeNotification,
    levelUpNotification,
    dismissLevelUpNotification,
    user,
  } = useApp();

  // Hourly Study Reminder State (Goal: Complete 1 chapter every 3 hours)
  const [studyStartTime, setStudyStartTime] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('devpulse_study_start');
      const parsed = saved ? parseInt(saved, 10) : 0;
      if (parsed && Date.now() - parsed < THREE_HOURS_MS) return parsed;
    } catch {}
    const now = Date.now();
    try { localStorage.setItem('devpulse_study_start', now.toString()); } catch {}
    return now;
  });

  const [lastHourlyAlert, setLastHourlyAlert] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('devpulse_last_hourly_alert');
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  const [initialSolvedCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('devpulse_study_initial_solved');
      if (saved) return parseInt(saved, 10);
    } catch {}
    const count = Object.keys(user.solvedExercises || {}).length;
    try { localStorage.setItem('devpulse_study_initial_solved', count.toString()); } catch {}
    return count;
  });

  const [timeRemaining, setTimeRemaining] = useState<number>(THREE_HOURS_MS);
  const [isWidgetMinimized, setIsWidgetMinimized] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('devpulse_goal_minimized');
      return saved !== null ? saved === 'true' : true;
    } catch {
      return true;
    }
  });

  const toggleWidgetMinimized = (val: boolean) => {
    setIsWidgetMinimized(val);
    try {
      localStorage.setItem('devpulse_goal_minimized', val.toString());
    } catch {}
  };
  const [activeHourlyPopup, setActiveHourlyPopup] = useState<string | null>(null);
  const [hasNotificationPermission, setHasNotificationPermission] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      return Notification.permission === 'granted';
    }
    return false;
  });

  // Calculate chapters/exercises completed in current 3-hour window
  const currentSolvedCount = Object.keys(user.solvedExercises || {}).length;
  const chaptersCompleted = Math.max(0, currentSolvedCount - initialSolvedCount);
  const goalMet = chaptersCompleted >= 1;

  // Request browser push notification permission
  const requestNotificationPermission = async () => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      const perm = await Notification.requestPermission();
      setHasNotificationPermission(perm === 'granted');
      if (perm === 'granted') {
        new Notification('DevPulse Study Reminder Enabled', {
          body: 'We will remind you every 1 hour to complete at least one chapter in 3 hours!',
          icon: '/favicon.png',
        });
      }
    }
  };

  // Test trigger reminder immediately
  const triggerTestReminder = () => {
    const hoursLeft = Math.max(1, Math.ceil(timeRemaining / ONE_HOUR_MS));
    const msg = `⏰ Study Reminder: Complete at least 1 chapter! You have ${hoursLeft} hour${hoursLeft > 1 ? 's' : ''} remaining in your 3-hour window.`;
    setActiveHourlyPopup(msg);
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('DevPulse Hourly Study Reminder', {
        body: msg,
        icon: '/favicon.png',
      });
    }
  };

  // Timer loop: updates countdown and fires hourly reminder if no chapter completed
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const elapsed = now - studyStartTime;

      if (elapsed >= THREE_HOURS_MS) {
        // Reset 3-hour window
        const nextStart = now;
        setStudyStartTime(nextStart);
        setLastHourlyAlert(0);
        try {
          localStorage.setItem('devpulse_study_start', nextStart.toString());
          localStorage.setItem('devpulse_study_initial_solved', currentSolvedCount.toString());
          localStorage.removeItem('devpulse_last_hourly_alert');
        } catch {}
        setTimeRemaining(THREE_HOURS_MS);
      } else {
        const remaining = THREE_HOURS_MS - elapsed;
        setTimeRemaining(remaining);

        // Check 1-hour interval for reminder (e.g. at 1 hr, 2 hr, etc.)
        const hourMark = Math.floor(elapsed / ONE_HOUR_MS);
        if (hourMark > 0 && hourMark > lastHourlyAlert) {
          setLastHourlyAlert(hourMark);
          try { localStorage.setItem('devpulse_last_hourly_alert', hourMark.toString()); } catch {}

          if (!goalMet) {
            const hoursLeft = 3 - hourMark;
            const alertText = `⏰ 1 Hour Elapsed! Remember your goal: complete at least 1 chapter (${hoursLeft} hour${hoursLeft > 1 ? 's' : ''} left in this 3-hour window).`;
            setActiveHourlyPopup(alertText);

            if ('Notification' in window && Notification.permission === 'granted') {
              new Notification('DevPulse Hourly Study Reminder', {
                body: alertText,
                icon: '/favicon.png',
              });
            }
          }
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [studyStartTime, lastHourlyAlert, goalMet, currentSolvedCount]);

  // Format remaining time into HH:MM:SS
  const formatTime = (ms: number) => {
    const totalSecs = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(totalSecs / 3600);
    const m = Math.floor((totalSecs % 3600) / 60);
    const s = totalSecs % 60;
    return `${h}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
  };

  return (
    <>
      {/* Hourly Reminder Popup Toast */}
      {activeHourlyPopup && (
        <div
          role="alert"
          className="fixed top-5 right-5 z-50 w-[min(24rem,calc(100vw-2rem))] rounded-xl border border-amber-500/50 bg-slate-900/95 p-4 shadow-2xl backdrop-blur-md diagram-reveal"
        >
          <div className="flex items-start gap-3">
            <Bell className="mt-0.5 h-5 w-5 shrink-0 animate-bounce text-amber-400" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                  Hourly Study Reminder
                </span>
                <button
                  type="button"
                  onClick={() => setActiveHourlyPopup(null)}
                  className="-mr-1 -mt-1 rounded p-1 text-slate-400 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-1 text-xs leading-5 text-slate-200">{activeHourlyPopup}</p>
              <div className="mt-3 flex items-center gap-2">
                <a
                  href="/software-engineering"
                  className="rounded bg-emerald-400 px-3 py-1 text-xs font-semibold text-slate-950 hover:bg-emerald-300"
                >
                  Start Chapter Now
                </a>
                <button
                  type="button"
                  onClick={() => setActiveHourlyPopup(null)}
                  className="rounded border border-slate-700 px-2.5 py-1 text-xs text-slate-400 hover:text-white"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Persistent Floating Study Goal Reminder Widget (Bottom-Left) */}
      <aside
        aria-label="3-Hour Study Goal Timer"
        className="fixed bottom-4 left-4 z-40 max-w-xs transition-all duration-200"
      >
        {isWidgetMinimized ? (
          <button
            type="button"
            onClick={() => toggleWidgetMinimized(false)}
            className="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/95 px-3 py-1.5 text-xs font-medium text-slate-300 shadow-xl backdrop-blur-md transition-all hover:border-emerald-500/50 hover:bg-slate-900 hover:text-white"
            title="Expand 3-Hour Study Goal Timer"
          >
            <Clock className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span>Study Goal: {formatTime(timeRemaining)}</span>
          </button>
        ) : (
          <div className="rounded-xl border border-slate-800 bg-slate-900/95 p-3.5 shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
                <Clock className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                <span>Goal: 1 Chapter in 3h</span>
              </div>
              <button
                type="button"
                onClick={() => toggleWidgetMinimized(true)}
                className="rounded p-0.5 text-slate-400 hover:text-white text-[10px]"
                title="Minimize widget"
              >
                Hide
              </button>
            </div>

            <div className="mt-2.5">
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span>Time remaining:</span>
                <span className="font-mono font-semibold text-emerald-300">{formatTime(timeRemaining)}</span>
              </div>
              <div className="mt-1 flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Current progress:</span>
                <span className={goalMet ? 'font-semibold text-emerald-400' : 'text-amber-300'}>
                  {chaptersCompleted} / 1 chapter {goalMet ? '✓' : '(hourly alert on)'}
                </span>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-800/80 pt-2 text-[10px]">
              {!hasNotificationPermission ? (
                <button
                  type="button"
                  onClick={requestNotificationPermission}
                  className="rounded bg-emerald-500/20 px-2 py-1 font-semibold text-emerald-300 hover:bg-emerald-500/30"
                >
                  Enable Push Alerts
                </button>
              ) : (
                <span className="text-emerald-400/80">Push alerts enabled</span>
              )}
              <button
                type="button"
                onClick={triggerTestReminder}
                className="rounded border border-slate-700 px-2 py-1 text-slate-400 hover:text-white"
              >
                Test Alert
              </button>
            </div>
          </div>
        )}
      </aside>

      {/* Existing Badge Notification */}
      {badgeNotification && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 w-[min(22rem,calc(100vw-2.5rem))] rounded-lg border border-slate-800 bg-slate-900 p-3.5 shadow-xl"
        >
          <div className="flex items-start gap-3">
            <Award className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <p className="text-[11px] uppercase tracking-widest text-slate-500">Badge unlocked</p>
                <button
                  onClick={dismissBadgeNotification}
                  className="-mr-1 -mt-1 rounded p-1 text-slate-500 transition-colors hover:bg-slate-800 hover:text-white"
                  aria-label="Dismiss"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-1 text-sm font-medium text-slate-100">{badgeNotification.title}</p>
              <p className="mt-0.5 text-xs leading-5 text-slate-400">{badgeNotification.description}</p>
              <a
                href={TAB_PAGES.profileBadges}
                className="mt-2 inline-block text-xs text-emerald-400 hover:text-emerald-300"
              >
                View badges
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Existing Level Up Notification */}
      {levelUpNotification !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-lg border border-slate-800 bg-slate-900 p-6 text-center">
            <Zap className="mx-auto h-6 w-6 text-emerald-400" aria-hidden="true" />
            <p className="mt-3 text-[11px] uppercase tracking-widest text-slate-500">Level up</p>
            <p className="mt-1 text-2xl font-semibold text-white">{levelUpNotification}</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Higher league placement and leaderboard standing unlocked.
            </p>
            <button
              onClick={dismissLevelUpNotification}
              className="mt-5 w-full rounded-md bg-emerald-400 px-4 py-2 text-sm font-medium text-slate-950 transition-colors hover:bg-emerald-300"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </>
  );
};
