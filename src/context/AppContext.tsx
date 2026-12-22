import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  UserProfile,
  LanguageId,
  ForumPost,
  Badge,
  LeaderboardUser,
  SoftwareEngineeringProgress,
} from '../types';
import { COURSES, ALL_EXERCISES, findAnyExercise } from '../data/courses';
import { BADGES } from '../data/badgesData';
import { SEED_FORUM_POSTS } from '../data/forumData';
import { SEED_LEADERBOARD, LEAGUE_TIERS } from '../data/leaderboardData';
import { getTodayChallenge } from '../data/challenges';
import { useConvexData } from '../convex/cloud';
import {
  dateKey,
  awardXp,
  AwardResult,
  BadgeContext,
  normalizeUser,
  purchaseStreakFreeze,
} from '../utils/progress';
import { personalizeDefaultProfile } from '../utils/accountProfile';
import {
  NavigationTab,
  navigateToTab,
  readPageTab,
  readExerciseFromUrl,
  replaceExerciseInUrl,
  readStoredTrack,
  storeTrack,
} from '../utils/routes';

const BADGE_CONTEXT: BadgeContext = {
  exerciseTrack: Object.fromEntries(ALL_EXERCISES.map(e => [e.id, e.trackId])),
  sqlExerciseIds: (COURSES.sql?.modules.flatMap(m => m.exercises) || []).map(e => e.id),
};

const EMPTY_SOFTWARE_ENGINEERING_PROGRESS: SoftwareEngineeringProgress = {
  masteredLessons: {},
  videoWatchedMap: {},
  videoProgress: {},
  quizAttempts: {},
  passedChapters: {},
  chapterScores: {},
};

const readStoredMap = <T extends boolean | number>(
  key: string,
  isValue: (value: unknown) => value is T
): Record<string, T> => {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) return {};
    const parsed: unknown = JSON.parse(saved);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return {};
    return Object.fromEntries(
      Object.entries(parsed).filter((entry): entry is [string, T] => isValue(entry[1]))
    );
  } catch {
    return {};
  }
};

const readLegacySoftwareEngineeringProgress = (): SoftwareEngineeringProgress => ({
  masteredLessons: readStoredMap(
    'devpulse_se_mastered',
    (value): value is boolean => typeof value === 'boolean'
  ),
  videoWatchedMap: readStoredMap(
    'devpulse_video_watched100',
    (value): value is boolean => typeof value === 'boolean'
  ),
  videoProgress: readStoredMap(
    'devpulse_video_progress',
    (value): value is number => typeof value === 'number'
  ),
  quizAttempts: readStoredMap(
    'devpulse_quiz_attempts',
    (value): value is number => typeof value === 'number'
  ),
  passedChapters: readStoredMap(
    'devpulse_chapters_passed',
    (value): value is boolean => typeof value === 'boolean'
  ),
  chapterScores: readStoredMap(
    'devpulse_chapter_scores',
    (value): value is number => typeof value === 'number'
  ),
});

const createNewUser = (): UserProfile => {
  return {
    ...INITIAL_USER,
    level: 1,
    currentXp: 0,
    nextLevelXp: 100,
    streak: 0,
    longestStreak: 0,
    streakFreezes: 0,
    lastActiveDate: dateKey(),
    solvedExercises: {},
    unlockedBadgeIds: [],
    starredProjectIds: [],
    totalXpEarned: 0,
    spentXp: 0,
    weeklyXp: 0,
    softwareEngineeringProgress: EMPTY_SOFTWARE_ENGINEERING_PROGRESS,
  };
};

// Every tab is rendered by its own HTML document, so this type now lives with
// the page routes. Re-exported here so existing imports keep working.
export type { NavigationTab };

const isLanguageId = (value: string): value is LanguageId =>
  Object.prototype.hasOwnProperty.call(COURSES, value);

interface AppContextType {
  user: UserProfile;
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  currentTrackId: LanguageId;
  setCurrentTrackId: (id: LanguageId) => void;
  currentExerciseId: string;
  setCurrentExerciseId: (id: string) => void;
  selectExercise: (id: string) => void;
  completeExercise: (exerciseId: string, submittedCode: string, xpEarned: number) => void;
  solveDailyChallenge: (submittedCode: string, xpEarned: number) => void;
  sandboxCode: Record<LanguageId, string>;
  setSandboxCode: (lang: LanguageId, code: string) => void;
  sandboxLanguage: LanguageId;
  setSandboxLanguage: (lang: LanguageId) => void;
  forkCodeToSandbox: (code: string, language: LanguageId) => void;
  forumPosts: ForumPost[];
  createForumPost: (post: Omit<ForumPost, 'id' | 'authorId' | 'authorName' | 'authorAvatar' | 'authorAvatarBg' | 'createdAt' | 'upvotes' | 'commentsCount' | 'comments'>) => void;
  upvoteForumPost: (postId: string) => void;
  addCommentToPost: (postId: string, content: string) => void;
  markAnswerAccepted: (postId: string, commentId: string) => void;
  toggleStarProject: (postId: string) => void;
  useStreakFreeze: () => boolean;
  buyStreakFreeze: (xpCost: number) => boolean;
  updateUserProfile: (updates: Partial<UserProfile>) => Promise<void>;
  updateSoftwareEngineeringProgress: (updates: Partial<SoftwareEngineeringProgress>) => void;
  badgeNotification: Badge | null;
  dismissBadgeNotification: () => void;
  levelUpNotification: number | null;
  dismissLevelUpNotification: () => void;
  leaderboardUsers: LeaderboardUser[];
  userRank: number;
  profileReady: boolean;
  cloudSyncEnabled: boolean;
  syncError: string | null;
  retryCloudSync: () => void;
  triggerConfetti: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const DEFAULT_SANDBOX_CODE: Record<LanguageId, string> = {
  python: `# DevPulse Python Interactive Sandbox
# Write any Python code and hit "Run Code"

def fibonacci(n):
    a, b = 0, 1
    result = []
    for _ in range(n):
        result.append(a)
        a, b = b, a + b
    return result

print("Generated Fibonacci Series:")
print(fibonacci(10))
`,
  javascript: `// DevPulse Modern JavaScript Playground
// Run modern JS with full console output

const developers = [
  { name: 'Alice', language: 'TypeScript', solved: 42 },
  { name: 'Bob', language: 'Python', solved: 35 },
  { name: 'Charlie', language: 'Go', solved: 28 },
];

const totalSolved = developers.reduce((acc, dev) => acc + dev.solved, 0);
console.log('Total problems solved by team:', totalSolved);

const topPerformer = developers.sort((a, b) => b.solved - a.solved)[0];
console.log('Top coder:', topPerformer.name, 'with', topPerformer.solved, 'exercises');
`,
  typescript: `// DevPulse TypeScript Playground
interface DeveloperMetric {
  id: string;
  name: string;
  languages: string[];
  streakDays: number;
}

const coder: DeveloperMetric = {
  id: 'dev-001',
  name: 'Alex Rivera',
  languages: ['TypeScript', 'Python', 'SQL'],
  streakDays: 14
};

console.log('Developer profile:', coder.name);
console.log('Current streak:', coder.streakDays, 'days unbroken!');
`,
  java: `public class Solution {
  public static void main(String[] args) {
    System.out.println("Hello from the Java playground!");
  }
}
`,
  go: `// DevPulse Go Playground (Simulation)
package main

func main() {
    languages := []string{"Go", "Rust", "Python", "TypeScript"}
    fmt.Println("Languages active in DevPulse:")
    for i, lang := range languages {
        fmt.Println(i+1, "->", lang)
    }
}
`,
  sql: `-- DevPulse Interactive Relational SQL
-- Query the in-memory database: employees, departments, products, orders

SELECT 
  department, 
  COUNT(id) AS head_count, 
  AVG(salary) AS average_salary
FROM employees
GROUP BY department
ORDER BY average_salary DESC;
`,
  springboot: `// Spring Boot — video-first track. Watch the lecture, then experiment here.
// Example: a REST controller method
@GetMapping("/hello")
public String hello() { return "Hello, Spring Boot!"; }
`,
  react: `// React — video-first track. Watch the lecture, then experiment here.
function Counter() {
  const [n, setN] = React.useState(0);
  return React.createElement("button", { onClick: () => setN(n + 1) }, "Clicked " + n);
}
`,
  angular: `// Angular — video-first track. Watch the lecture, then experiment here.
// Example: a standalone component
@Component({ selector: 'app-hello', template: '<h1>Hello Angular</h1>' })
export class HelloComponent {}
`,
  github: `# GitHub — video-first track. Watch the lecture, then experiment here.
# Common workflow:
git switch -c feature
git add .
git commit -m "feat: add feature"
git push -u origin feature
`,
  ai: `# AI Skills — video-first track. Watch the lecture, then experiment here.
# Example prompt pattern:
# Role + Task + Context + Output format
`,
  aws: `# AWS — video-first track. Watch the lecture, then experiment here.
# Example: list S3 buckets (AWS CLI)
aws s3 ls
`,
};

const INITIAL_USER: UserProfile = {
  id: 'user-current',
  username: 'learner',
  displayName: 'Learner',
  bio: '',
  avatarSeed: 'learner',
  avatarBg: 'bg-emerald-600',
  joinedDate: 'October 2026',
  level: 3,
  currentXp: 385,
  nextLevelXp: 600,
  streak: 5,
  longestStreak: 12,
  streakFreezes: 2,
  lastActiveDate: dateKey(),
  league: 'Gold',
  solvedExercises: {
    'py-ex-1': { passedAt: new Date(Date.now() - 86400000 * 2).toISOString(), code: 'def is_palindrome(s):\n    c = "".join(x.lower() for x in s if x.isalnum())\n    return c == c[::-1]' },
    'js-ex-1': { passedAt: new Date(Date.now() - 86400000).toISOString(), code: 'function chunkArray(array, size) {\n  const result = [];\n  for (let i = 0; i < array.length; i += size) result.push(array.slice(i, i + size));\n  return result;\n}' }
  },
  unlockedBadgeIds: ['first-code', 'streak-3', 'community-beacon'],
  starredProjectIds: ['post-2']
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const convexData = useConvexData();
  const [profileReady, setProfileReady] = useState(!convexData?.enabled);
  // Load initial state with localStorage support. LocalStorage is the source of
  // truth for progress on this device and is read regardless of whether Convex
  // cloud sync is enabled, so chapter/quiz progress survives reloads. When
  // Convex is enabled and there is no local profile yet, start fresh and let the
  // cloud populate it.
  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('devpulse_user_profile');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Ensure new fields exist and level/league/streak are consistent
        return normalizeUser(
          {
            ...INITIAL_USER,
            ...parsed,
            softwareEngineeringProgress:
              parsed.softwareEngineeringProgress ?? readLegacySoftwareEngineeringProgress(),
          },
          dateKey()
        );
      }
    } catch {
      // Fallback
    }
    if (convexData?.enabled) return createNewUser();
    return normalizeUser(
      {
        ...INITIAL_USER,
        softwareEngineeringProgress: readLegacySoftwareEngineeringProgress(),
      },
      dateKey()
    );
  });

  // Always read/write the latest user through a ref so several updates in one
  // tick never overwrite each other, and side effects (confetti, badge popups)
  // stay out of React state updaters.
  const userRef = useRef(user);
  const commitUser = (next: UserProfile) => {
    userRef.current = next;
    setUser(next);
  };
  const cloudReadyRef = useRef(false);
  const initializationStartedRef = useRef(false);
  const cloudSnapshotRef = useRef<{
    profile: string;
    forumPosts: string;
    sandboxCode: string;
    sandboxLanguage: string;
  } | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [syncRetry, setSyncRetry] = useState(0);

  // Each tab is a separate HTML document, so the active tab is a property of
  // the page itself rather than React state.
  const activeTab = readPageTab();

  const exerciseFromUrl = readExerciseFromUrl();
  const [currentExerciseId, setCurrentExerciseIdState] = useState<string>(
    () => exerciseFromUrl ?? 'py-ex-1'
  );
  const [currentTrackId, setCurrentTrackIdState] = useState<LanguageId>(() => {
    if (exerciseFromUrl) {
      const exercise = findAnyExercise(exerciseFromUrl);
      if (exercise) return exercise.trackId;
    }
    return readStoredTrack(isLanguageId) ?? 'python';
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('devpulse_theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {}
    return 'light'; // Default to light mode as requested
  });

  const toggleTheme = () => {
    setTheme(prev => {
      const next = prev === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem('devpulse_theme', next);
      } catch {}
      return next;
    });
  };

  useEffect(() => {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      if (theme === 'dark') {
        root.classList.add('dark');
        root.classList.remove('light');
        root.setAttribute('data-theme', 'dark');
      } else {
        root.classList.add('light');
        root.classList.remove('dark');
        root.setAttribute('data-theme', 'light');
      }
    }
  }, [theme]);

  const setCurrentTrackId = (id: LanguageId) => {
    setCurrentTrackIdState(id);
    storeTrack(id);
  };

  const setCurrentExerciseId = (id: string) => {
    const exercise = findAnyExercise(id);
    if (exercise) setCurrentTrackId(exercise.trackId);
    setCurrentExerciseIdState(id);
    if (activeTab === 'workspace') replaceExerciseInUrl(id);
  };

  // Navigating between tabs loads another document.
  const setActiveTab = (tab: NavigationTab) => {
    if (tab === activeTab) return;
    navigateToTab(tab);
  };

  const [sandboxCode, setSandboxCodeState] = useState<Record<LanguageId, string>>(() => {
    try {
      const saved = localStorage.getItem('devpulse_sandbox_code');
      if (saved) return JSON.parse(saved);
    } catch {}
    return DEFAULT_SANDBOX_CODE;
  });

  const [sandboxLanguage, setSandboxLanguageState] = useState<LanguageId>(() => {
    // Persisted so "fork to playground" lands on the right language after the
    // full page load.
    try {
      const saved = localStorage.getItem('devpulse_sandbox_language');
      if (saved && isLanguageId(saved)) return saved;
    } catch {}
    return 'javascript';
  });

  const setSandboxLanguage = (lang: LanguageId) => {
    setSandboxLanguageState(lang);
    try {
      localStorage.setItem('devpulse_sandbox_language', lang);
    } catch {}
  };
  const [forumPosts, setForumPosts] = useState<ForumPost[]>(() => {
    try {
      const saved = localStorage.getItem('devpulse_forum_posts');
      if (saved) return JSON.parse(saved);
    } catch {}
    return SEED_FORUM_POSTS;
  });

  const [badgeNotification, setBadgeNotification] = useState<Badge | null>(null);
  const [levelUpNotification, setLevelUpNotification] = useState<number | null>(null);

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('devpulse_user_profile', JSON.stringify(user));
    } catch {}
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem('devpulse_sandbox_code', JSON.stringify(sandboxCode));
    } catch {}
  }, [sandboxCode]);

  useEffect(() => {
    try {
      localStorage.setItem('devpulse_forum_posts', JSON.stringify(forumPosts));
    } catch {}
  }, [forumPosts]);

  useEffect(() => {
    try {
      localStorage.setItem('devpulse_sandbox_language', sandboxLanguage);
    } catch {}
  }, [sandboxLanguage]);

  useEffect(() => {
    if (convexData?.loadError) {
      setSyncError(`Could not load cloud data: ${convexData.loadError}`);
    }
  }, [convexData?.loadError]);

  useEffect(() => {
    const identity = convexData?.identity;
    if (!convexData?.enabled || !convexData.data || !identity) return;

    const remote = convexData.data;
    if (!remote.profile || !remote.forumPosts || !remote.sandboxCode || !remote.sandboxLanguage) {
      if (initializationStartedRef.current) return;
      initializationStartedRef.current = true;
      const initialProfile = userRef.current;
      void convexData
        .initialize({
          profile: {
            ...initialProfile,
            ...personalizeDefaultProfile(initialProfile, identity),
          },
          forumPosts,
          sandboxCode,
          sandboxLanguage,
        })
        .catch((error: unknown) => {
          initializationStartedRef.current = false;
          setSyncError(error instanceof Error ? error.message : String(error));
        });
      return;
    }

    const remoteProfile = normalizeUser(remote.profile, dateKey());
    const remoteSeProgress = remoteProfile.softwareEngineeringProgress || EMPTY_SOFTWARE_ENGINEERING_PROGRESS;
    const localSeProgress = userRef.current.softwareEngineeringProgress || EMPTY_SOFTWARE_ENGINEERING_PROGRESS;

    const mergeBoolMap = (a: Record<string, boolean>, b: Record<string, boolean>): Record<string, boolean> => {
      const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
      const result: Record<string, boolean> = {};
      for (const k of keys) {
        result[k] = Boolean(a[k] || b[k]);
      }
      return result;
    };

    const mergeNumberMap = (
      a: Record<string, number>,
      b: Record<string, number>,
      combine: (x: number, y: number) => number
    ): Record<string, number> => {
      const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
      const result: Record<string, number> = {};
      for (const k of keys) {
        const valA = a[k] ?? 0;
        const valB = b[k] ?? 0;
        result[k] = combine(valA, valB);
      }
      return result;
    };

    const mergedSeProgress: SoftwareEngineeringProgress = {
      masteredLessons: mergeBoolMap(remoteSeProgress.masteredLessons, localSeProgress.masteredLessons),
      videoWatchedMap: mergeBoolMap(remoteSeProgress.videoWatchedMap, localSeProgress.videoWatchedMap),
      videoProgress: mergeNumberMap(remoteSeProgress.videoProgress, localSeProgress.videoProgress, Math.max),
      quizAttempts: mergeNumberMap(remoteSeProgress.quizAttempts, localSeProgress.quizAttempts, Math.max),
      passedChapters: mergeBoolMap(remoteSeProgress.passedChapters, localSeProgress.passedChapters),
      chapterScores: mergeNumberMap(remoteSeProgress.chapterScores, localSeProgress.chapterScores, Math.max),
    };

    const mergedSolvedExercises = {
      ...(remoteProfile.solvedExercises || {}),
      ...(userRef.current.solvedExercises || {}),
    };

    const mergedTotalXp = Math.max(
      remoteProfile.totalXpEarned ?? remoteProfile.currentXp ?? 0,
      userRef.current.totalXpEarned ?? userRef.current.currentXp ?? 0
    );
    const mergedStreak = Math.max(remoteProfile.streak ?? 0, userRef.current.streak ?? 0);
    const mergedLongestStreak = Math.max(remoteProfile.longestStreak ?? 0, userRef.current.longestStreak ?? 0);
    const mergedBadges = Array.from(new Set([
      ...(remoteProfile.unlockedBadgeIds || []),
      ...(userRef.current.unlockedBadgeIds || [])
    ]));

    const profile = {
      ...remoteProfile,
      totalXpEarned: mergedTotalXp,
      currentXp: mergedTotalXp,
      streak: mergedStreak,
      longestStreak: mergedLongestStreak,
      unlockedBadgeIds: mergedBadges,
      solvedExercises: mergedSolvedExercises,
      softwareEngineeringProgress: mergedSeProgress,
      avatarUrl: remoteProfile.avatarUrl || userRef.current.avatarUrl,
      ...personalizeDefaultProfile(remoteProfile, identity),
    };
    const nextSnapshot = {
      profile: JSON.stringify(profile),
      forumPosts: JSON.stringify(remote.forumPosts),
      sandboxCode: JSON.stringify(remote.sandboxCode),
      sandboxLanguage: JSON.stringify(remote.sandboxLanguage),
    };
    const previousSnapshot = cloudSnapshotRef.current;
    cloudSnapshotRef.current = nextSnapshot;
    cloudReadyRef.current = true;
    setProfileReady(true);
    setSyncError(null);

    if (!previousSnapshot || previousSnapshot.profile !== nextSnapshot.profile) {
      if (JSON.stringify(profile) !== JSON.stringify(userRef.current)) commitUser(profile);
    }
    if (!previousSnapshot || previousSnapshot.forumPosts !== nextSnapshot.forumPosts) {
      let forumResetPending = false;
      try {
        forumResetPending = !localStorage.getItem('devpulse_forum_reset_v1');
      } catch {}
      if (forumResetPending) {
        try {
          localStorage.setItem('devpulse_forum_reset_v1', '1');
        } catch {}
        setForumPosts([]);
        void convexData.saveForumPosts([]).catch(() => {});
      } else {
        setForumPosts(current =>
          JSON.stringify(current) === nextSnapshot.forumPosts ? current : remote.forumPosts!
        );
      }
    }
    if (!previousSnapshot || previousSnapshot.sandboxCode !== nextSnapshot.sandboxCode) {
      setSandboxCodeState(current =>
        JSON.stringify(current) === nextSnapshot.sandboxCode ? current : remote.sandboxCode!
      );
    }
    if (!previousSnapshot || previousSnapshot.sandboxLanguage !== nextSnapshot.sandboxLanguage) {
      setSandboxLanguageState(current =>
        JSON.stringify(current) === nextSnapshot.sandboxLanguage
          ? current
          : remote.sandboxLanguage!
      );
    }
  }, [
    convexData?.data,
    convexData?.enabled,
    convexData?.identity,
    forumPosts,
    sandboxCode,
    sandboxLanguage,
    syncRetry,
  ]);

  useEffect(() => {
    if (!convexData?.enabled || !cloudReadyRef.current) return;
    const value = JSON.stringify(user);
    if (cloudSnapshotRef.current?.profile === value) return;

    const previousValue = cloudSnapshotRef.current?.profile ?? '';
    cloudSnapshotRef.current = { ...cloudSnapshotRef.current!, profile: value };
    void convexData.saveProfile(user).then(
      () => setSyncError(null),
      (error: unknown) => {
        if (cloudSnapshotRef.current?.profile === value) {
          cloudSnapshotRef.current = { ...cloudSnapshotRef.current, profile: previousValue };
        }
        setSyncError(error instanceof Error ? error.message : String(error));
      }
    );
  }, [user, convexData, syncRetry]);

  useEffect(() => {
    if (!convexData?.enabled || !cloudReadyRef.current) return;
    const value = JSON.stringify(forumPosts);
    if (cloudSnapshotRef.current?.forumPosts === value) return;

    const previousValue = cloudSnapshotRef.current?.forumPosts ?? '';
    cloudSnapshotRef.current = { ...cloudSnapshotRef.current!, forumPosts: value };
    void convexData.saveForumPosts(forumPosts).then(
      () => setSyncError(null),
      (error: unknown) => {
        if (cloudSnapshotRef.current?.forumPosts === value) {
          cloudSnapshotRef.current = { ...cloudSnapshotRef.current, forumPosts: previousValue };
        }
        setSyncError(error instanceof Error ? error.message : String(error));
      }
    );
  }, [forumPosts, convexData, syncRetry]);

  useEffect(() => {
    if (!convexData?.enabled || !cloudReadyRef.current) return;
    const value = JSON.stringify(sandboxCode);
    if (cloudSnapshotRef.current?.sandboxCode === value) return;

    const previousValue = cloudSnapshotRef.current?.sandboxCode ?? '';
    cloudSnapshotRef.current = { ...cloudSnapshotRef.current!, sandboxCode: value };
    void convexData.saveSandboxCode(sandboxCode).then(
      () => setSyncError(null),
      (error: unknown) => {
        if (cloudSnapshotRef.current?.sandboxCode === value) {
          cloudSnapshotRef.current = { ...cloudSnapshotRef.current, sandboxCode: previousValue };
        }
        setSyncError(error instanceof Error ? error.message : String(error));
      }
    );
  }, [sandboxCode, convexData, syncRetry]);

  useEffect(() => {
    if (!convexData?.enabled || !cloudReadyRef.current) return;
    const value = JSON.stringify(sandboxLanguage);
    if (cloudSnapshotRef.current?.sandboxLanguage === value) return;

    const previousValue = cloudSnapshotRef.current?.sandboxLanguage ?? '';
    cloudSnapshotRef.current = { ...cloudSnapshotRef.current!, sandboxLanguage: value };
    void convexData.saveSandboxLanguage(sandboxLanguage).then(
      () => setSyncError(null),
      (error: unknown) => {
        if (cloudSnapshotRef.current?.sandboxLanguage === value) {
          cloudSnapshotRef.current = { ...cloudSnapshotRef.current, sandboxLanguage: previousValue };
        }
        setSyncError(error instanceof Error ? error.message : String(error));
      }
    );
  }, [sandboxLanguage, convexData, syncRetry]);

  const retryCloudSync = () => {
    setSyncRetry(retry => retry + 1);
    convexData?.reloadData();
  };

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899']
      });
    } catch {
      // ignore
    }
  };

  const setSandboxCode = (lang: LanguageId, code: string) => {
    setSandboxCodeState(prev => ({ ...prev, [lang]: code }));
  };

  const selectExercise = (exerciseId: string) => {
    const ex = findAnyExercise(exerciseId);
    if (ex) setCurrentTrackId(ex.trackId);
    setCurrentExerciseIdState(exerciseId);
    navigateToTab('workspace', `?exercise=${encodeURIComponent(exerciseId)}`);
  };

  const forkCodeToSandbox = (code: string, language: LanguageId) => {
    // Persist synchronously: the tab change below triggers a full page load, so
    // effects would never get a chance to flush the state.
    const nextCode = { ...sandboxCode, [language]: code };
    setSandboxCodeState(nextCode);
    setSandboxLanguage(language);
    try {
      localStorage.setItem('devpulse_sandbox_code', JSON.stringify(nextCode));
    } catch {}
    navigateToTab('sandbox');
  };

  const announce = (r: AwardResult) => {
    if (r.leveledUpTo) {
      setLevelUpNotification(r.leveledUpTo);
      triggerConfetti();
    }
    if (r.newBadgeIds.length > 0) {
      const b = BADGES.find(x => x.id === r.newBadgeIds[0]);
      if (b) setBadgeNotification(b);
    }
  };

  const addXp = (amount: number, countsForStreak = true) => {
    const result = awardXp(userRef.current, amount, dateKey(), BADGE_CONTEXT, countsForStreak);
    commitUser(result.user);
    announce(result);
  };

  const completeExercise = (exerciseId: string, submittedCode: string, xpEarned: number) => {
    const prev = userRef.current;
    const isAlreadySolved = Boolean(prev.solvedExercises[exerciseId]);
    const xpToAward = isAlreadySolved ? Math.round(xpEarned * 0.25) : xpEarned;

    commitUser({
      ...prev,
      solvedExercises: {
        ...prev.solvedExercises,
        [exerciseId]: { passedAt: new Date().toISOString(), code: submittedCode }
      }
    });

    addXp(xpToAward, true);
    triggerConfetti();
  };

  const solveDailyChallenge = (submittedCode: string, xpEarned: number) => {
    const today = dateKey();
    const prev = userRef.current;
    if (prev.dailyChallengeSolvedDate === today) return; // already rewarded today

    const todayChallenge = getTodayChallenge();
    const unlocked = [...prev.unlockedBadgeIds];
    if (!unlocked.includes('daily-hunter')) {
      unlocked.push('daily-hunter');
      const b = BADGES.find(x => x.id === 'daily-hunter');
      if (b) setBadgeNotification(b);
    }

    commitUser({
      ...prev,
      dailyChallengeSolvedDate: today,
      solvedExercises: {
        ...prev.solvedExercises,
        [todayChallenge.id]: { passedAt: new Date().toISOString(), code: submittedCode }
      },
      unlockedBadgeIds: unlocked
    });

    addXp(xpEarned, true);
    triggerConfetti();
  };

  // Freezes are now spent automatically when a day is missed (see advanceStreak).
  // This manual version is kept so existing UI code keeps working.
  const useStreakFreeze = (): boolean => {
    const prev = userRef.current;
    if (prev.streakFreezes <= 0) return false;
    commitUser({ ...prev, streakFreezes: prev.streakFreezes - 1 });
    return true;
  };

  const buyStreakFreeze = (xpCost: number): boolean => {
    const next = purchaseStreakFreeze(userRef.current, xpCost);
    if (!next) return false;
    commitUser(next);
    return true;
  };

  const updateUserProfile = async (updates: Partial<UserProfile>) => {
    const nextUser = { ...userRef.current, ...updates };
    try {
      localStorage.setItem('devpulse_user_profile', JSON.stringify(nextUser));
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setSyncError(`Could not save your profile in this browser: ${message}`);
      throw error;
    }

    commitUser(nextUser);

    if (!convexData?.enabled || !cloudReadyRef.current) return;

    const value = JSON.stringify(nextUser);
    const previousValue = cloudSnapshotRef.current?.profile ?? '';
    cloudSnapshotRef.current = { ...cloudSnapshotRef.current!, profile: value };
    try {
      await convexData.saveProfile(nextUser);
      setSyncError(null);
    } catch (error) {
      if (cloudSnapshotRef.current?.profile === value) {
        cloudSnapshotRef.current = { ...cloudSnapshotRef.current, profile: previousValue };
      }
      const message = error instanceof Error ? error.message : String(error);
      setSyncError(message);
      throw error;
    }
  };

  const updateSoftwareEngineeringProgress = (
    updates: Partial<SoftwareEngineeringProgress>
  ) => {
    const current =
      userRef.current.softwareEngineeringProgress ?? EMPTY_SOFTWARE_ENGINEERING_PROGRESS;
    const nextProgress = { ...current, ...updates };
    const nextUser = {
      ...userRef.current,
      softwareEngineeringProgress: nextProgress,
    };
    commitUser(nextUser);

    if (convexData?.enabled && cloudReadyRef.current) {
      void convexData.saveProfile(nextUser).catch((error: unknown) => {
        setSyncError(error instanceof Error ? error.message : String(error));
      });
    }
  };

  // Forum actions
  const createForumPost = (
    postData: Omit<
      ForumPost,
      'id' | 'authorId' | 'authorName' | 'authorAvatar' | 'authorAvatarBg' | 'createdAt' | 'upvotes' | 'commentsCount' | 'comments'
    >
  ) => {
    const newPost: ForumPost = {
      ...postData,
      id: `post-${Date.now()}`,
      authorId: user.id,
      authorName: user.displayName,
      authorAvatar: user.avatarSeed,
      authorAvatarBg: user.avatarBg,
      createdAt: 'Just now',
      upvotes: 1,
      commentsCount: 0,
      comments: []
    };

    setForumPosts(prev => [newPost, ...prev]);
    addXp(25, false);

    // Check project architect badge
    if (postData.category === 'projects' || postData.isCollaborative) {
      const p = userRef.current;
      if (!p.unlockedBadgeIds.includes('project-architect')) {
        commitUser({ ...p, unlockedBadgeIds: [...p.unlockedBadgeIds, 'project-architect'] });
        const b = BADGES.find(x => x.id === 'project-architect');
        if (b) setBadgeNotification(b);
      }
    }
  };

  const upvoteForumPost = (postId: string) => {
    const prevUser = userRef.current;
    const already = (prevUser.upvotedPostIds ?? []).includes(postId);
    commitUser({
      ...prevUser,
      upvotedPostIds: already
        ? (prevUser.upvotedPostIds ?? []).filter(id => id !== postId)
        : [...(prevUser.upvotedPostIds ?? []), postId]
    });
    setForumPosts(prev =>
      prev.map(p =>
        p.id === postId ? { ...p, upvotes: Math.max(0, p.upvotes + (already ? -1 : 1)) } : p
      )
    );
  };

  const addCommentToPost = (postId: string, content: string) => {
    const comment = {
      id: `comm-${Date.now()}`,
      authorId: user.id,
      authorName: user.displayName,
      authorAvatar: user.avatarSeed,
      authorAvatarBg: user.avatarBg,
      content,
      createdAt: 'Just now',
      upvotes: 0
    };

    setForumPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          return {
            ...p,
            commentsCount: p.commentsCount + 1,
            comments: [...p.comments, comment]
          };
        }
        return p;
      })
    );

    addXp(15, false);
  };

  const markAnswerAccepted = (postId: string, commentId: string) => {
    setForumPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          return {
            ...p,
            isResolved: true,
            hasAcceptedAnswer: true,
            comments: p.comments.map(c => ({
              ...c,
              isAcceptedAnswer: c.id === commentId
            }))
          };
        }
        return p;
      })
    );
  };

  const toggleStarProject = (postId: string) => {
    const prev = userRef.current;
    const isStarred = prev.starredProjectIds.includes(postId);
    commitUser({
      ...prev,
      starredProjectIds: isStarred
        ? prev.starredProjectIds.filter(id => id !== postId)
        : [...prev.starredProjectIds, postId]
    });
  };

  const dismissBadgeNotification = () => setBadgeNotification(null);
  const dismissLevelUpNotification = () => setLevelUpNotification(null);

  // Compute dynamic leaderboard placing current user accurately
  const currentUserEntry: LeaderboardUser = {
    id: user.id,
    rank: 1, // Will be computed
    username: user.username,
    displayName: user.displayName,
    avatarSeed: user.avatarSeed,
    avatarBg: user.avatarBg,
    weeklyXp: user.weeklyXp ?? 0,
    totalXp: user.totalXpEarned ?? user.currentXp,
    streak: user.streak,
    league: user.league,
    topLanguage: currentTrackId,
    isCurrentUser: true
  };

  const allLeaderboardUsers: LeaderboardUser[] = [
    ...SEED_LEADERBOARD.filter(u => u.id !== user.id),
    currentUserEntry
  ]
    .sort((a, b) => b.weeklyXp - a.weeklyXp)
    .map((u, idx) => ({ ...u, rank: idx + 1 }));

  const userRank = allLeaderboardUsers.find(u => u.isCurrentUser)?.rank || 1;

  return (
    <AppContext.Provider
      value={{
        user,
        activeTab,
        setActiveTab,
        currentTrackId,
        setCurrentTrackId,
        currentExerciseId,
        setCurrentExerciseId,
        selectExercise,
        completeExercise,
        solveDailyChallenge,
        sandboxCode,
        setSandboxCode,
        sandboxLanguage,
        setSandboxLanguage,
        forkCodeToSandbox,
        forumPosts,
        createForumPost,
        upvoteForumPost,
        addCommentToPost,
        markAnswerAccepted,
        toggleStarProject,
        useStreakFreeze,
        buyStreakFreeze,
        updateUserProfile,
        updateSoftwareEngineeringProgress,
        badgeNotification,
        dismissBadgeNotification,
        levelUpNotification,
        dismissLevelUpNotification,
        leaderboardUsers: allLeaderboardUsers,
        userRank,
        profileReady,
        cloudSyncEnabled: convexData?.enabled ?? false,
        syncError,
        retryCloudSync,
        triggerConfetti,
        theme,
        toggleTheme
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
