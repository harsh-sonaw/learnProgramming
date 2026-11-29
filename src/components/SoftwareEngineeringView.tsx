import React, { useState, useEffect, useMemo, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  Activity,
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Code2,
  Copy,
  Cpu,
  Database,
  ExternalLink,
  FileCode2,
  Flame,
  Folder,
  FolderOpen,
  GitBranch,
  Globe,
  HelpCircle,
  Layers,
  Lock,
  Maximize2,
  Minimize2,
  Network,
  Play,
  RotateCcw,
  Search,
  Server,
  Share2,
  Shield,
  Sliders,
  Sparkles,
  Terminal,
  Trophy,
  Video,
} from 'lucide-react';
import {
  ENGINEERING_LESSONS,
  ENGINEERING_REFERENCES,
  ENGINEERING_STAGES,
  PROJECT_STRUCTURES,
  INTERACTIVE_FLOWCHARTS,
  STRIDE_MATRIX,
  CLOUD_ARCHITECTURE_TIERS,
  SECURITY_COMPONENTS,
  SECURE_DELIVERY,
  ORDER_SEQUENCE_DIAGRAM,
  DESIGN_PATTERNS_CATALOG,
  CAPACITY_PRESETS,
  SAMPLE_ADRS,
  SE_QUIZ_QUESTIONS,
  type DeliveryStage,
  type EngineeringLesson,
  type FlowNode,
  type InteractiveFlowchart,
  type ProjectNode,
  type ProjectStructureModel,
  type SecurityComponent,
  type StageName,
  type StrideThreatItem,
  type ArchitectureTier,
  type SequenceMessage,
  type DesignPatternItem,
  type CapacityPreset,
  type AdrDocument,
  type QuizQuestion,
} from '../data/softwareEngineering';
import { CHAPTER_QUIZZES } from '../data/chapterQuizzes';
import { Button, Page, PageHeader, Section } from './ui';

const STAGE_THEMES: Record<string, {
  color: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  cardBorderHover: string;
  dotColor: string;
  icon: React.ComponentType<{ className?: string }>;
}> = {
  'SDLC & Requirements': {
    color: 'emerald',
    badgeBg: 'bg-emerald-500/10',
    badgeBorder: 'border-emerald-500/30',
    badgeText: 'text-blue-900 dark:text-emerald-300',
    cardBorderHover: 'hover:border-blue-500/60 dark:hover:border-emerald-500/60',
    dotColor: 'bg-blue-600 dark:bg-emerald-400',
    icon: GitBranch,
  },
  'Architecture & Design': {
    color: 'cyan',
    badgeBg: 'bg-cyan-500/10',
    badgeBorder: 'border-cyan-500/30',
    badgeText: 'text-cyan-300',
    cardBorderHover: 'hover:border-cyan-500/60',
    dotColor: 'bg-cyan-400',
    icon: Layers,
  },
  'Patterns & Clean Code': {
    color: 'purple',
    badgeBg: 'bg-purple-500/10',
    badgeBorder: 'border-purple-500/30',
    badgeText: 'text-purple-300',
    cardBorderHover: 'hover:border-purple-500/60',
    dotColor: 'bg-purple-400',
    icon: Code2,
  },
  'Security & DevSecOps': {
    color: 'rose',
    badgeBg: 'bg-rose-500/10',
    badgeBorder: 'border-rose-500/30',
    badgeText: 'text-rose-300',
    cardBorderHover: 'hover:border-rose-500/60',
    dotColor: 'bg-rose-400',
    icon: Shield,
  },
  'Testing & QA': {
    color: 'amber',
    badgeBg: 'bg-amber-500/10',
    badgeBorder: 'border-amber-500/30',
    badgeText: 'text-amber-300',
    cardBorderHover: 'hover:border-amber-500/60',
    dotColor: 'bg-amber-400',
    icon: CheckCircle2,
  },
  'DevOps, SRE & Operations': {
    color: 'indigo',
    badgeBg: 'bg-indigo-500/10',
    badgeBorder: 'border-indigo-500/30',
    badgeText: 'text-indigo-300',
    cardBorderHover: 'hover:border-indigo-500/60',
    dotColor: 'bg-indigo-400',
    icon: Terminal,
  },
};

export const SoftwareEngineeringView: React.FC = () => {
  // --- Dedicated Topic View State ---
  // When activeTopicId is set, user is "redirected" into that specific topic
  const [activeTopicId, setActiveTopicId] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      const param = new URLSearchParams(window.location.search).get('topic');
      if (param && ENGINEERING_LESSONS.some(l => l.id === param)) return param;
    }
    return null;
  });

  const activeLesson = useMemo(() => {
    if (!activeTopicId) return null;
    return ENGINEERING_LESSONS.find(l => l.id === activeTopicId) || null;
  }, [activeTopicId]);

  const [isVideoExpanded, setIsVideoExpanded] = useState<boolean>(true);
  const [isTheaterMode, setIsTheaterMode] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const openTopic = (lessonId: string) => {
    const idx = ENGINEERING_LESSONS.findIndex(l => l.id === lessonId);
    if (idx > 0 && !isChapterUnlocked(idx)) {
      const prevLesson = ENGINEERING_LESSONS[idx - 1];
      setLockedNotice(`🔒 Chapter Locked: You must complete and pass Chapter #${idx}: "${prevLesson.title}" with at least 50% score on the assessment to unlock this chapter.`);
      return;
    }
    setActiveTopicId(lessonId);
    setLockedNotice(null);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('topic', lessonId);
      window.history.pushState({}, '', url.toString());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const closeTopic = () => {
    setActiveTopicId(null);
    setIsTheaterMode(false);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('topic');
      window.history.pushState({}, '', url.toString());
      const el = document.getElementById('curriculum-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Next / Previous topic in dedicated topic view
  const currentTopicIndex = useMemo(() => {
    if (!activeTopicId) return -1;
    return ENGINEERING_LESSONS.findIndex(l => l.id === activeTopicId);
  }, [activeTopicId]);

  const prevTopic = currentTopicIndex > 0 ? ENGINEERING_LESSONS[currentTopicIndex - 1] : null;
  const nextTopic = currentTopicIndex < ENGINEERING_LESSONS.length - 1 ? ENGINEERING_LESSONS[currentTopicIndex + 1] : null;

  // --- Curriculum Filters & Search ---
  const [selectedStage, setSelectedStage] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [masteredLessons, setMasteredLessons] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('devpulse_se_mastered');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // --- Video Watching & Chapter Assessment Progression State ---
  const [videoWatchedMap, setVideoWatchedMap] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('devpulse_video_watched100');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [videoProgress, setVideoProgress] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('devpulse_video_progress');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [quizAttempts, setQuizAttempts] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('devpulse_quiz_attempts');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [passedChapters, setPassedChapters] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('devpulse_chapters_passed');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [chapterScores, setChapterScores] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('devpulse_chapter_scores');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmittedMap, setQuizSubmittedMap] = useState<Record<string, boolean>>({});
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);

  // Chapter 0 is unlocked by default. Chapter i is unlocked ONLY if Chapter i - 1 has passed!
  const isChapterUnlocked = (lessonIndex: number): boolean => {
    if (lessonIndex <= 0) return true;
    const prevLesson = ENGINEERING_LESSONS[lessonIndex - 1];
    return Boolean(passedChapters[prevLesson.id]);
  };

  const handleCompleteVideo = (lessonId: string) => {
    setVideoWatchedMap(prev => {
      const next = { ...prev, [lessonId]: true };
      try { localStorage.setItem('devpulse_video_watched100', JSON.stringify(next)); } catch {}
      return next;
    });

    setVideoProgress(prev => {
      const next = { ...prev, [lessonId]: 100 };
      try { localStorage.setItem('devpulse_video_progress', JSON.stringify(next)); } catch {}
      return next;
    });

    // If previously failed 2 attempts, re-watching resets attempts!
    if ((quizAttempts[lessonId] || 0) >= 2) {
      setQuizAttempts(prev => {
        const next = { ...prev, [lessonId]: 0 };
        try { localStorage.setItem('devpulse_quiz_attempts', JSON.stringify(next)); } catch {}
        return next;
      });
      setQuizSubmittedMap(prev => ({ ...prev, [lessonId]: false }));
      setSelectedQuizAnswers({});
    }

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#34d399', '#38bdf8', '#fbbf24']
      });
    } catch {}

    const el = document.getElementById('chapter-assessment-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectChapterOption = (qId: string, optId: string) => {
    if (quizSubmittedMap[activeTopicId || ''] && passedChapters[activeTopicId || '']) return;
    setSelectedQuizAnswers(prev => ({ ...prev, [qId]: optId }));
  };

  const handleSubmitChapterQuiz = (lessonId: string) => {
    const questions = CHAPTER_QUIZZES[lessonId] || [];
    if (questions.length === 0) return;

    const unanswered = questions.some(q => !selectedQuizAnswers[q.id]);
    if (unanswered) {
      alert(`Please answer all ${questions.length} questions before submitting.`);
      return;
    }

    const correctCount = questions.filter(q => {
      const selected = selectedQuizAnswers[q.id];
      const correctOpt = q.options.find(o => o.isCorrect);
      return selected === correctOpt?.id;
    }).length;

    const score = Math.round((correctCount / questions.length) * 100);
    const passed = score >= 50;

    setChapterScores(prev => {
      const next = { ...prev, [lessonId]: Math.max(score, prev[lessonId] || 0) };
      try { localStorage.setItem('devpulse_chapter_scores', JSON.stringify(next)); } catch {}
      return next;
    });

    setQuizSubmittedMap(prev => ({ ...prev, [lessonId]: true }));

    if (passed) {
      setPassedChapters(prev => {
        const next = { ...prev, [lessonId]: true };
        try { localStorage.setItem('devpulse_chapters_passed', JSON.stringify(next)); } catch {}
        return next;
      });

      setMasteredLessons(prev => {
        const next = { ...prev, [lessonId]: true };
        try { localStorage.setItem('devpulse_se_mastered', JSON.stringify(next)); } catch {}
        return next;
      });

      setQuizAttempts(prev => {
        const next = { ...prev, [lessonId]: 0 };
        try { localStorage.setItem('devpulse_quiz_attempts', JSON.stringify(next)); } catch {}
        return next;
      });

      try {
        confetti({
          particleCount: 110,
          spread: 80,
          origin: { y: 0.5 },
          colors: ['#34d399', '#10b981', '#38bdf8', '#fbbf24', '#c084fc']
        });
      } catch {}
    } else {
      const nextAtt = (quizAttempts[lessonId] || 0) + 1;
      setQuizAttempts(prev => {
        const next = { ...prev, [lessonId]: nextAtt };
        try { localStorage.setItem('devpulse_quiz_attempts', JSON.stringify(next)); } catch {}
        return next;
      });

      if (nextAtt >= 2) {
        // Lockout! Reset watch status so student must re-watch
        setVideoWatchedMap(prev => {
          const next = { ...prev, [lessonId]: false };
          try { localStorage.setItem('devpulse_video_watched100', JSON.stringify(next)); } catch {}
          return next;
        });
        setVideoProgress(prev => {
          const next = { ...prev, [lessonId]: 0 };
          try { localStorage.setItem('devpulse_video_progress', JSON.stringify(next)); } catch {}
          return next;
        });
      }
    }
  };

  const handleRetryQuiz = (lessonId: string) => {
    setSelectedQuizAnswers({});
    setQuizSubmittedMap(prev => ({ ...prev, [lessonId]: false }));
  };

  const toggleMastery = (lessonId: string) => {
    setMasteredLessons(prev => {
      const willBeMastered = !prev[lessonId];
      const next = { ...prev, [lessonId]: willBeMastered };
      try {
        localStorage.setItem('devpulse_se_mastered', JSON.stringify(next));
      } catch {}
      if (willBeMastered) {
        try {
          confetti({
            particleCount: 75,
            spread: 60,
            origin: { y: 0.7 },
            colors: ['#34d399', '#10b981', '#38bdf8', '#fbbf24', '#a855f7'],
          });
        } catch {}
      }
      return next;
    });
  };

  const handleCopyTopicLink = (topicId: string) => {
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.origin + '/software-engineering');
      url.searchParams.set('topic', topicId);
      navigator.clipboard.writeText(url.toString());
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const nextUnmasteredTopic = useMemo(() => {
    return ENGINEERING_LESSONS.find(l => !masteredLessons[l.id]) || null;
  }, [masteredLessons]);

  const masteredCount = Object.values(masteredLessons).filter(Boolean).length;
  const masteryPercentage = Math.round((masteredCount / ENGINEERING_LESSONS.length) * 100);

  const filteredLessons = useMemo(() => {
    return ENGINEERING_LESSONS.filter(lesson => {
      const matchesStage = selectedStage === 'All' || lesson.stage === selectedStage;
      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !q ||
        lesson.title.toLowerCase().includes(q) ||
        lesson.summary.toLowerCase().includes(q) ||
        lesson.explanation.toLowerCase().includes(q) ||
        lesson.takeaways.some(t => t.toLowerCase().includes(q));
      return matchesStage && matchesQuery;
    });
  }, [selectedStage, searchQuery]);

  // --- Project Structure Studio State ---
  const [activeStructureIndex, setActiveStructureIndex] = useState<number>(0);
  const currentStructure: ProjectStructureModel = PROJECT_STRUCTURES[activeStructureIndex] || PROJECT_STRUCTURES[0];
  const [selectedProjectNode, setSelectedProjectNode] = useState<ProjectNode>(currentStructure.root);
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    'clean-root': true,
    'clean-src': true,
    'clean-domain': true,
    'clean-app': true,
    'clean-infra': true,
    'clean-presentation': true,
    'ms-root': true,
    'ms-internal': true,
    'fs-root': true,
    'fs-src': true,
    'fs-app': true,
  });

  const toggleFolder = (folderId: string) => {
    setExpandedFolders(prev => ({ ...prev, [folderId]: !prev[folderId] }));
  };

  const handleSelectStructure = (index: number) => {
    setActiveStructureIndex(index);
    const newStruct = PROJECT_STRUCTURES[index];
    setSelectedProjectNode(newStruct.root);
  };

  // --- Interactive Flowchart Lab State ---
  const [activeFlowIndex, setActiveFlowIndex] = useState<number>(0);
  const currentFlowchart: InteractiveFlowchart = INTERACTIVE_FLOWCHARTS[activeFlowIndex] || INTERACTIVE_FLOWCHARTS[0];
  const [selectedFlowNode, setSelectedFlowNode] = useState<FlowNode>(currentFlowchart.nodes[0]);
  const [activeScenarioId, setActiveScenarioId] = useState<string | null>(null);
  const [autoPlayStep, setAutoPlayStep] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const autoPlayTimerRef = useRef<number | null>(null);

  const handleSelectFlowchart = (index: number) => {
    setActiveFlowIndex(index);
    const flow = INTERACTIVE_FLOWCHARTS[index];
    setSelectedFlowNode(flow.nodes[0]);
    setActiveScenarioId(null);
    setIsAutoPlaying(false);
  };

  const currentScenario = useMemo(() => {
    return currentFlowchart.scenarios.find(s => s.id === activeScenarioId) || null;
  }, [currentFlowchart, activeScenarioId]);

  useEffect(() => {
    if (isAutoPlaying && currentScenario) {
      autoPlayTimerRef.current = window.setInterval(() => {
        setAutoPlayStep(prev => {
          const nextStep = prev + 1;
          if (nextStep >= currentScenario.activePath.length) {
            setIsAutoPlaying(false);
            return prev;
          }
          const nodeId = currentScenario.activePath[nextStep];
          const node = currentFlowchart.nodes.find(n => n.id === nodeId);
          if (node) setSelectedFlowNode(node);
          return nextStep;
        });
      }, 1500);
    } else {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    }
    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [isAutoPlaying, currentScenario, currentFlowchart]);

  const runScenario = (scenarioId: string) => {
    setActiveScenarioId(scenarioId);
    const scen = currentFlowchart.scenarios.find(s => s.id === scenarioId);
    if (scen && scen.activePath.length > 0) {
      const firstNodeId = scen.activePath[0];
      const node = currentFlowchart.nodes.find(n => n.id === firstNodeId);
      if (node) setSelectedFlowNode(node);
      setAutoPlayStep(0);
      setIsAutoPlaying(true);
    }
  };

  const handleStepForward = () => {
    const list = currentScenario ? currentScenario.activePath : currentFlowchart.nodes.map(n => n.id);
    const currIdx = list.indexOf(selectedFlowNode.id);
    if (currIdx < list.length - 1) {
      const nextId = list[currIdx + 1];
      const node = currentFlowchart.nodes.find(n => n.id === nextId);
      if (node) setSelectedFlowNode(node);
    }
  };

  const handleStepBack = () => {
    const list = currentScenario ? currentScenario.activePath : currentFlowchart.nodes.map(n => n.id);
    const currIdx = list.indexOf(selectedFlowNode.id);
    if (currIdx > 0) {
      const prevId = list[currIdx - 1];
      const node = currentFlowchart.nodes.find(n => n.id === prevId);
      if (node) setSelectedFlowNode(node);
    }
  };

  const resetFlow = () => {
    setIsAutoPlaying(false);
    setActiveScenarioId(null);
    setSelectedFlowNode(currentFlowchart.nodes[0]);
  };

  // --- STRIDE Threat Modeling State ---
  const [selectedStrideLetter, setSelectedStrideLetter] = useState<'S' | 'T' | 'R' | 'I' | 'D' | 'E'>('S');
  const activeStrideItem = useMemo(() => {
    return STRIDE_MATRIX.find(item => item.letter === selectedStrideLetter) || STRIDE_MATRIX[0];
  }, [selectedStrideLetter]);
  const [attackSimulationState, setAttackSimulationState] = useState<'idle' | 'scanning' | 'blocked'>('idle');

  const triggerAttackSim = () => {
    setAttackSimulationState('scanning');
    setTimeout(() => {
      setAttackSimulationState('blocked');
      setTimeout(() => {
        setAttackSimulationState('idle');
      }, 4000);
    }, 1200);
  };

  // --- UML Sequence Diagram State ---
  const [activeSeqMsgIdx, setActiveSeqMsgIdx] = useState<number>(0);
  const activeSeqMsg: SequenceMessage = ORDER_SEQUENCE_DIAGRAM.messages[activeSeqMsgIdx] || ORDER_SEQUENCE_DIAGRAM.messages[0];

  // --- Design Patterns State ---
  const [selectedPatternId, setSelectedPatternId] = useState<string>(DESIGN_PATTERNS_CATALOG[0].id);
  const [patternTab, setPatternTab] = useState<'solution' | 'problem'>('solution');
  const activePattern = useMemo(() => {
    return DESIGN_PATTERNS_CATALOG.find(p => p.id === selectedPatternId) || DESIGN_PATTERNS_CATALOG[0];
  }, [selectedPatternId]);

  // --- System Design Capacity Estimator State ---
  const [dau, setDau] = useState<number>(10000000);
  const [readsPerUser, setReadsPerUser] = useState<number>(20);
  const [writesPerUser, setWritesPerUser] = useState<number>(2);
  const [payloadSizeKb, setPayloadSizeKb] = useState<number>(10);

  const capacityMetrics = useMemo(() => {
    const totalReadsPerDay = dau * readsPerUser;
    const totalWritesPerDay = dau * writesPerUser;
    const readQps = Math.round(totalReadsPerDay / 86400);
    const peakReadQps = Math.round(readQps * 2.5);
    const writeQps = Math.round(totalWritesPerDay / 86400);
    const peakWriteQps = Math.round(writeQps * 2.5);
    const dailyStorageGb = Math.round((totalWritesPerDay * payloadSizeKb) / (1024 * 1024) * 10) / 10;
    const fiveYearStorageTb = Math.round((dailyStorageGb * 365 * 5) / 1024 * 10) / 10;
    const ingressMbps = Math.round(((writeQps * payloadSizeKb * 8) / 1024) * 10) / 10;
    const egressMbps = Math.round(((readQps * payloadSizeKb * 8) / 1024) * 10) / 10;
    const cacheRamGb = Math.round(((totalReadsPerDay * payloadSizeKb * 0.2) / (1024 * 1024)) * 10) / 10;

    return {
      readQps,
      peakReadQps,
      writeQps,
      peakWriteQps,
      dailyStorageGb,
      fiveYearStorageTb,
      ingressMbps,
      egressMbps,
      cacheRamGb,
    };
  }, [dau, readsPerUser, writesPerUser, payloadSizeKb]);

  const applyCapacityPreset = (preset: CapacityPreset) => {
    setDau(preset.dau);
    setReadsPerUser(preset.readsPerUser);
    setWritesPerUser(preset.writesPerUser);
    setPayloadSizeKb(preset.payloadSizeKb);
  };

  // --- ADR State ---
  const [selectedAdrId, setSelectedAdrId] = useState<string>(SAMPLE_ADRS[0].id);
  const activeAdr = useMemo(() => {
    return SAMPLE_ADRS.find(a => a.id === selectedAdrId) || SAMPLE_ADRS[0];
  }, [selectedAdrId]);

  // --- Quiz State ---
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const handleSelectQuizOption = (questionId: string, optionId: string) => {
    setQuizAnswers(prev => ({ ...prev, [questionId]: optionId }));
  };

  // --- Cloud Architecture Tiers State ---
  const [selectedCloudTier, setSelectedCloudTier] = useState<ArchitectureTier>(CLOUD_ARCHITECTURE_TIERS[0]);

  return (
    <Page width="wide">
      {/* Page Header */}
      <PageHeader
        eyebrow="Software Engineering Mastery"
        title="Software Engineering, Architecture & Flowchart Studio"
        description="A complete curriculum covering SDLC, System Design, Clean Code, Threat Modeling (STRIDE), Testing Strategy, CI/CD, and SRE. Fully interactive with active click navigation, simulation controls, and animations."
        actions={
          <div className="flex items-center gap-2">
            <a
              href="/"
              className="inline-flex min-h-8 items-center justify-center rounded-md border border-slate-700 bg-slate-900 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800"
            >
              LearnProgramming
            </a>
          </div>
        }
      />

      {/* Progress & Quick Navigation Bar */}
      <div className="mb-8 rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900/80 to-slate-950/80 p-5 sm:p-6 shadow-xl backdrop-blur-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-white">
                Engineering Curriculum Mastery
              </span>
              <span className="rounded-full bg-emerald-400/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300 border border-emerald-500/30">
                {masteredCount} of {ENGINEERING_LESSONS.length} Mastered
              </span>
            </div>
            <p className="mt-1.5 text-xs text-slate-400 max-w-xl">
              Advance through 31 industry-grade engineering lessons with on-screen video lectures, architecture diagrams, and staff-level challenges.
            </p>
          </div>

          {nextUnmasteredTopic && (
            <button
              type="button"
              onClick={() => openTopic(nextUnmasteredTopic.id)}
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-200 transition-all hover:bg-emerald-500/25 hover:border-emerald-300 hover:text-white shadow-lg"
            >
              <Play className="h-3.5 w-3.5 text-emerald-400 fill-emerald-400" aria-hidden="true" />
              <span>Resume: {nextUnmasteredTopic.title}</span>
              <ChevronRight className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Progress meter */}
        <div className="mt-4 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-800/80">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 transition-all duration-700 ease-out shadow-sm"
              style={{ width: `${masteryPercentage}%` }}
              role="progressbar"
              aria-valuenow={masteryPercentage}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Software engineering curriculum mastery progress"
            />
          </div>
          <span className="font-mono text-xs font-bold text-emerald-300 shrink-0">
            {masteryPercentage}%
          </span>
        </div>

        {/* Quick Studio Jump Navigation */}
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-800/80 pt-3 text-xs">
          <span className="self-center mr-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Interactive Labs:
          </span>
          <a href="#curriculum-section" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1 text-slate-300 hover:border-emerald-400 hover:text-white transition-colors">
            <Video className="h-3 w-3 text-emerald-400" />
            <span>Curriculum (31)</span>
          </a>
          <a href="#project-structure-section" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1 text-slate-300 hover:border-cyan-400 hover:text-white transition-colors">
            <Folder className="h-3 w-3 text-cyan-400" />
            <span>Project Structures</span>
          </a>
          <a href="#flowchart-lab-section" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1 text-slate-300 hover:border-emerald-400 hover:text-white transition-colors">
            <Activity className="h-3 w-3 text-emerald-400" />
            <span>Flowcharts</span>
          </a>
          <a href="#sequence-diagram-section" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1 text-slate-300 hover:border-purple-400 hover:text-white transition-colors">
            <Layers className="h-3 w-3 text-purple-400" />
            <span>Sequence Diagrams</span>
          </a>
          <a href="#capacity-calculator-section" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1 text-slate-300 hover:border-amber-400 hover:text-white transition-colors">
            <Calculator className="h-3 w-3 text-amber-400" />
            <span>Capacity Calculator</span>
          </a>
          <a href="#design-patterns-section" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1 text-slate-300 hover:border-cyan-400 hover:text-white transition-colors">
            <Code2 className="h-3 w-3 text-cyan-400" />
            <span>Design Patterns</span>
          </a>
          <a href="#stride-threat-section" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1 text-slate-300 hover:border-rose-400 hover:text-white transition-colors">
            <Shield className="h-3 w-3 text-rose-400" />
            <span>STRIDE Security</span>
          </a>
          <a href="#cloud-architecture-section" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1 text-slate-300 hover:border-sky-400 hover:text-white transition-colors">
            <Server className="h-3 w-3 text-sky-400" />
            <span>Cloud System Design</span>
          </a>
          <a href="#quiz-assessment-section" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1 text-slate-300 hover:border-indigo-400 hover:text-white transition-colors">
            <HelpCircle className="h-3 w-3 text-indigo-400" />
            <span>Quiz Assessment</span>
          </a>
        </div>
      </div>

      {/* SECTION 1: TOPICS SECTION (WITH REDIRECT & BACK BUTTON BEHAVIOR) */}
      <section id="curriculum-section" className="mb-14 scroll-mt-6">
        {lockedNotice && (
          <div className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-amber-500/40 bg-amber-950/40 p-4 text-xs text-amber-200 shadow-xl backdrop-blur-sm">
            <div className="flex items-center gap-2.5">
              <Lock className="h-4.5 w-4.5 shrink-0 text-amber-400" />
              <span className="font-medium">{lockedNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => setLockedNotice(null)}
              className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-300 hover:bg-amber-500/20"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* If a topic is opened, show the DEDICATED TOPIC DETAIL VIEW with prominent BACK BUTTON */}
        {activeLesson ? (
          currentTopicIndex > 0 && !isChapterUnlocked(currentTopicIndex) ? (
            <div className="diagram-reveal rounded-3xl border border-amber-500/30 bg-slate-900/80 p-8 sm:p-12 text-center shadow-2xl backdrop-blur-md">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 mb-4 shadow-sm">
                <Lock className="h-7 w-7" aria-hidden="true" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Chapter Locked</h2>
              <p className="mt-2 text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
                No student can move to the next task until passing the previous module's test with at least 50%. Complete and pass Chapter #{currentTopicIndex}: <strong className="text-white">{prevTopic?.title}</strong> to unlock this module.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {prevTopic && (
                  <button
                    type="button"
                    onClick={() => openTopic(prevTopic.id)}
                    className="rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 shadow-md shadow-emerald-500/20"
                  >
                    Go to Chapter #{currentTopicIndex}: {prevTopic.title}
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeTopic}
                  className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-slate-600 hover:text-white"
                >
                  View All Chapters
                </button>
              </div>
            </div>
          ) : (
          <article
            key={activeLesson.id}
            aria-live="polite"
            className="diagram-reveal rounded-3xl border border-slate-800/80 bg-slate-900/60 p-6 sm:p-10 shadow-2xl backdrop-blur-md"
          >
            {/* TOP BAR WITH NAVIGATION, SHARE & MASTERY */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
              <button
                type="button"
                onClick={closeTopic}
                className="group inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/90 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-all duration-200 hover:border-emerald-400 hover:bg-slate-800 hover:text-white shadow-sm"
              >
                <ArrowLeft className="h-4 w-4 text-emerald-400 transition-transform duration-200 group-hover:-translate-x-1" aria-hidden="true" />
                <span>Back to All Topics</span>
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-xl border ${STAGE_THEMES[activeLesson.stage]?.badgeBorder || 'border-emerald-500/30'} ${STAGE_THEMES[activeLesson.stage]?.badgeBg || 'bg-emerald-500/10'} px-3 py-1 text-xs font-semibold uppercase tracking-wider ${STAGE_THEMES[activeLesson.stage]?.badgeText || 'text-emerald-300'}`}>
                  {activeLesson.stage}
                </span>

                <button
                  type="button"
                  onClick={() => handleCopyTopicLink(activeLesson.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/90 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-slate-600 hover:text-white transition-colors shadow-sm"
                  title="Copy permanent shareable link to this topic"
                >
                  {copiedLink ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-300 font-semibold">Link Copied!</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      <span>Share</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => toggleMastery(activeLesson.id)}
                  className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    masteredLessons[activeLesson.id]
                      ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200 shadow-md shadow-emerald-950/40'
                      : 'border-slate-700 bg-slate-800 text-slate-300 hover:border-emerald-500/40 hover:text-white shadow-sm'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  {masteredLessons[activeLesson.id] ? 'Topic Mastered ✓' : 'Mark as Mastered'}
                </button>
              </div>
            </div>

            {/* TOPIC HEADER */}
            <div className="mt-8">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <span className="rounded bg-slate-950 px-2 py-0.5 border border-slate-800 text-slate-300 font-bold">MODULE #{String(currentTopicIndex + 1).padStart(2, '0')}</span>
                <span>•</span>
                <span className="text-blue-900 dark:text-emerald-400 font-semibold">{activeLesson.stage}</span>
              </div>
              <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                {activeLesson.title}
              </h1>
              <p className="mt-3 text-sm sm:text-base font-normal leading-relaxed text-slate-300 max-w-3xl">
                {activeLesson.summary}
              </p>
            </div>

            {/* ON-SCREEN PLAYABLE VIDEO LECTURE */}
            <div className={`mt-8 rounded-2xl border transition-all duration-300 ${
              isTheaterMode
                ? 'border-emerald-500/50 bg-slate-950/95 p-4 sm:p-6 shadow-2xl ring-1 ring-emerald-500/30'
                : 'border-slate-800/80 bg-slate-950/75 p-4 sm:p-6 shadow-xl'
            }`}>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-400 shadow-sm">
                    <Video className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-white">
                        On-Screen Video Lecture
                      </h2>
                      <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300 border border-emerald-500/30">
                        Playable
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      {activeLesson.videoChannel ? `Curated course by ${activeLesson.videoChannel}` : 'Embedded course walkthrough'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={activeLesson.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/90 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-emerald-400 hover:bg-slate-800 hover:text-white shadow-sm"
                    title="Open on YouTube (video, playlist, or search queries)"
                  >
                    <span>Open on YouTube</span>
                    <ExternalLink className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setIsTheaterMode(prev => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-white shadow-sm"
                    title={isTheaterMode ? 'Switch to Standard player size' : 'Expand to Cinema/Theater player mode'}
                  >
                    {isTheaterMode ? (
                      <>
                        <Minimize2 className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                        <span className="hidden sm:inline">Standard</span>
                      </>
                    ) : (
                      <>
                        <Maximize2 className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                        <span className="hidden sm:inline">Theater</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsVideoExpanded(prev => !prev)}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-white shadow-sm"
                    aria-label={isVideoExpanded ? 'Minimize video player' : 'Expand video player'}
                  >
                    {isVideoExpanded ? 'Minimize' : 'Expand Video'}
                  </button>
                </div>
              </div>

              {isVideoExpanded ? (
                <div className="space-y-3">
                  <div className={`relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-800/90 bg-black shadow-2xl transition-all duration-300 ${
                    isTheaterMode ? 'max-h-[74vh]' : ''
                  }`}>
                    <iframe
                      key={activeLesson.youtubeVideoId}
                      src={`https://www.youtube-nocookie.com/embed/${activeLesson.youtubeVideoId}?rel=0&modestbranding=1`}
                      title={`${activeLesson.title} Video Lecture`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full border-0"
                      loading="lazy"
                    />
                  </div>

                  {/* Video footer bar with 100% Watch Progress */}
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-900/50 px-4 py-2.5 text-xs">
                    {videoWatchedMap[activeLesson.id] ? (
                      <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Video Watched (100%) — Chapter Assessment Unlocked!</span>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-3 w-full">
                        <div className="flex items-center gap-2 text-slate-300">
                          <Clock className="h-4 w-4 text-amber-400" />
                          <span>
                            {(quizAttempts[activeLesson.id] || 0) >= 2
                              ? '⛔ 2 attempts failed. You must re-watch the video 100% to attempt the test again.'
                              : 'Watch video to 100% to unlock the Chapter Assessment MCQs.'}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCompleteVideo(activeLesson.id)}
                          className="rounded-lg bg-emerald-500/20 border border-emerald-500/40 px-3.5 py-1.5 text-xs font-bold text-emerald-300 hover:bg-emerald-500/30 hover:text-white transition-all shadow-sm"
                        >
                          Mark 100% Watched (Unlock Test)
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between rounded-xl border border-slate-800/60 bg-slate-900/40 p-3.5 text-xs text-slate-300">
                  <span className="flex items-center gap-2">
                    <Play className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Video player is minimized. Click Expand Video to watch directly on screen.</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsVideoExpanded(true)}
                    className="font-semibold text-emerald-400 hover:underline"
                  >
                    Expand Video
                  </button>
                </div>
              )}
            </div>

            {/* COMPREHENSIVE EXPLANATION */}
            <div className="mt-8 rounded-2xl border border-slate-800/80 bg-slate-950/60 p-6 sm:p-7 text-sm sm:text-base leading-relaxed text-slate-200 shadow-inner">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                <BookOpen className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>Deep Architectural Overview</span>
              </div>
              <p className="text-slate-300 leading-relaxed">{activeLesson.explanation}</p>
            </div>

            {/* CORE ARCHITECTURAL PRINCIPLES */}
            <div className="mt-8 rounded-2xl border border-slate-800/80 bg-slate-950/40 p-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-blue-900 dark:text-emerald-400">
                Core Architectural Invariants & Takeaways
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {activeLesson.takeaways.map((takeaway, tIdx) => (
                  <li key={tIdx} className="flex items-start gap-3 rounded-xl border border-slate-800/80 bg-slate-900/70 p-3.5 text-xs sm:text-sm leading-relaxed text-slate-200 hover:border-emerald-500/40 transition-colors shadow-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* REAL WORLD PATTERN & COMMON PITFALLS */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {activeLesson.realWorldExample && (
                <div className="rounded-2xl border border-cyan-500/20 bg-cyan-950/15 p-5 sm:p-6 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
                    <Globe className="h-4 w-4" aria-hidden="true" />
                    <span>Industry Real-World Architecture</span>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-300">{activeLesson.realWorldExample}</p>
                </div>
              )}

              {activeLesson.commonPitfalls && activeLesson.commonPitfalls.length > 0 && (
                <div className="rounded-2xl border border-amber-500/20 bg-amber-950/15 p-5 sm:p-6 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                    <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                    <span>Common Anti-Patterns to Avoid</span>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {activeLesson.commonPitfalls.map((pitfall, pIdx) => (
                      <li key={pIdx} className="text-xs sm:text-sm leading-relaxed text-amber-200/90">
                        • {pitfall}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* PRACTICE DELIVERABLE CHALLENGE */}
            <div className="mt-8 rounded-2xl border border-blue-500/30 dark:border-emerald-500/30 bg-gradient-to-r from-blue-950/20 via-slate-900/50 to-indigo-950/20 dark:from-emerald-950/30 dark:to-teal-950/30 p-6 sm:p-7 shadow-lg">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-900 dark:text-emerald-400">
                Staff Engineer Practice Challenge
              </span>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-emerald-100/95 font-medium">{activeLesson.practice}</p>
            </div>

            {/* CHAPTER MASTERY ASSESSMENT (MCQS) */}
            <div id="chapter-assessment-section" className="mt-8 rounded-3xl border border-slate-800/80 bg-slate-950/70 p-6 sm:p-8 shadow-xl backdrop-blur-sm">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                    <HelpCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                        Chapter Mastery Assessment (Video MCQs)
                      </h3>
                      <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300 border border-emerald-500/30">
                        Passing: ≥ 50%
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Verify your architectural understanding. You must score ≥ 50% to unlock the next chapter.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {passedChapters[activeLesson.id] ? (
                    <span className="flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-300">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      <span>Passed ({chapterScores[activeLesson.id] || 100}%)</span>
                    </span>
                  ) : (
                    <span className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300">
                      Attempt {(quizAttempts[activeLesson.id] || 0) + 1} of 2
                    </span>
                  )}
                </div>
              </div>

              {!videoWatchedMap[activeLesson.id] ? (
                /* KNOWLEDGE GATE LOCKED CARD */
                <div className="rounded-2xl border border-amber-500/30 bg-amber-950/20 p-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 mb-3 border border-amber-500/30 shadow-sm">
                    <Lock className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h4 className="text-base font-bold text-white">Video Knowledge Gate Locked</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300 max-w-md mx-auto">
                    {(quizAttempts[activeLesson.id] || 0) >= 2 ? (
                      <span className="text-amber-200 font-semibold">
                        ⛔ Maximum 2 failed attempts reached. Per curriculum rules, you must re-watch the video 100% to unlock the test again.
                      </span>
                    ) : (
                      <span>
                        Watch 100% of the video lecture above to unlock the Chapter Assessment MCQs.
                      </span>
                    )}
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleCompleteVideo(activeLesson.id)}
                      className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400 shadow-sm"
                    >
                      I Watched 100% (Unlock Assessment)
                    </button>
                  </div>
                </div>
              ) : (
                /* ASSESSMENT QUESTIONS */
                <div className="space-y-6">
                  {/* QUESTION JUMP PALETTE & LIVE PROGRESS */}
                  {(() => {
                    const chapterQuestions = CHAPTER_QUIZZES[activeLesson.id] || [];
                    const isSubmitted = Boolean(quizSubmittedMap[activeLesson.id] || passedChapters[activeLesson.id]);
                    const answeredCount = chapterQuestions.filter(qItem => Boolean(selectedQuizAnswers[qItem.id])).length;
                    const completionPct = Math.round((answeredCount / Math.max(1, chapterQuestions.length)) * 100);

                    return (
                      <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4 sm:p-5 shadow-sm">
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                              Question Navigator (1 to {chapterQuestions.length})
                            </span>
                            <span className="rounded-full bg-blue-500/15 border border-blue-500/30 px-2 py-0.5 text-[10px] font-bold text-blue-900 dark:text-blue-300">
                              Answered: {answeredCount} / {chapterQuestions.length} ({completionPct}%)
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-400">
                            Passing Score: ≥ 50% (Need at least {Math.ceil(chapterQuestions.length * 0.5)} of {chapterQuestions.length} correct)
                          </div>
                        </div>

                        {/* 1..21 Question Jump Buttons */}
                        <div className="flex flex-wrap gap-1.5 sm:gap-2">
                          {chapterQuestions.map((qItem, i) => {
                            const isAnswered = Boolean(selectedQuizAnswers[qItem.id]);
                            const isCorrect = isSubmitted && selectedQuizAnswers[qItem.id] === qItem.options.find(o => o.isCorrect)?.id;
                            const isWrong = isSubmitted && isAnswered && !isCorrect;

                            let btnStyle = 'border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-500';
                            if (isSubmitted) {
                              if (isCorrect) btnStyle = 'border-green-600 bg-green-500/15 text-green-800 dark:border-green-500 dark:bg-green-500/20 dark:text-green-300 font-bold';
                              else if (isWrong) btnStyle = 'border-rose-600 bg-rose-500/15 text-rose-800 dark:border-rose-500 dark:bg-rose-500/20 dark:text-rose-300 font-bold';
                              else btnStyle = 'border-slate-800 bg-slate-900 text-slate-500';
                            } else if (isAnswered) {
                              btnStyle = 'border-blue-500 bg-blue-500/20 text-blue-900 dark:text-blue-300 font-bold shadow-sm';
                            }

                            return (
                              <button
                                key={qItem.id}
                                type="button"
                                onClick={() => {
                                  const el = document.getElementById(`mcq-card-${qItem.id}`);
                                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                }}
                                className={`flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border text-xs transition-all ${btnStyle}`}
                                title={`Jump to Question ${i + 1}`}
                              >
                                {i + 1}
                              </button>
                            );
                          })}
                        </div>

                        {/* Completion progress bar */}
                        <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                          <div
                            className="h-full bg-blue-600 dark:bg-emerald-400 transition-all duration-300"
                            style={{ width: `${completionPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })()}

                  {(CHAPTER_QUIZZES[activeLesson.id] || []).map((qItem, qIdx) => {
                    const isSubmitted = Boolean(quizSubmittedMap[activeLesson.id] || passedChapters[activeLesson.id]);
                    const selectedOpt = selectedQuizAnswers[qItem.id];
                    const correctOpt = qItem.options.find(o => o.isCorrect);

                    return (
                      <div id={`mcq-card-${qItem.id}`} key={qItem.id} className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-5 sm:p-6 shadow-sm scroll-mt-28">
                        <div className="mb-2 text-xs font-bold text-blue-900 dark:text-emerald-400">
                          QUESTION {qIdx + 1} OF {(CHAPTER_QUIZZES[activeLesson.id] || []).length}
                        </div>
                        <div className="text-xs text-slate-400 italic mb-2">
                          Scenario: {qItem.scenario}
                        </div>
                        <h4 className="text-sm font-semibold text-white mb-4">
                          {qItem.question}
                        </h4>

                        <div className="space-y-2">
                          {qItem.options.map(opt => {
                            const isSelected = selectedOpt === opt.id;
                            let optStyle = 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700';

                            if (isSubmitted) {
                              if (opt.isCorrect) {
                                optStyle = 'border-green-600/60 bg-green-500/15 text-green-800 dark:border-green-500/60 dark:bg-green-500/15 dark:text-green-300 font-semibold';
                              } else if (isSelected && !opt.isCorrect) {
                                optStyle = 'border-rose-600/60 bg-rose-500/15 text-rose-800 dark:border-rose-500/60 dark:bg-rose-500/15 dark:text-rose-300 font-semibold';
                              } else {
                                optStyle = 'border-slate-800/60 bg-slate-950/40 text-slate-500';
                              }
                            } else if (isSelected) {
                              // Instant feedback: chosen answer is green when correct, red when wrong.
                              optStyle = opt.isCorrect
                                ? 'border-green-600 bg-green-500/15 text-green-800 dark:border-green-500/60 dark:bg-green-500/20 dark:text-green-300 font-semibold shadow-sm'
                                : 'border-rose-600 bg-rose-500/15 text-rose-800 dark:border-rose-500/60 dark:bg-rose-500/20 dark:text-rose-300 font-semibold shadow-sm';
                            }

                            return (
                              <button
                                key={opt.id}
                                type="button"
                                disabled={isSubmitted}
                                onClick={() => handleSelectChapterOption(qItem.id, opt.id)}
                                className={`w-full rounded-xl border p-3.5 text-left text-xs transition-all flex items-start gap-3 ${optStyle}`}
                              >
                                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-slate-700 text-[10px] font-bold">
                                  {isSelected ? (opt.isCorrect ? '✓' : '✕') : isSubmitted && opt.isCorrect ? '✓' : opt.id.replace('o', '')}
                                </span>
                                <span className="flex-1">{opt.text}</span>
                              </button>
                            );
                          })}
                        </div>

                        {isSubmitted && (
                          <div className="mt-3 rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-xs text-slate-300">
                            <span className="font-bold text-emerald-400">Explanation: </span>
                            {(selectedOpt && qItem.options.find(o => o.id === selectedOpt)?.explanation) || correctOpt?.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {/* SUBMIT / RETRY ACTIONS */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                    {!quizSubmittedMap[activeLesson.id] && !passedChapters[activeLesson.id] ? (
                      <button
                        type="button"
                        onClick={() => handleSubmitChapterQuiz(activeLesson.id)}
                        className="rounded-xl bg-emerald-500 px-6 py-3 text-xs font-bold text-slate-950 hover:bg-emerald-400 shadow-lg shadow-emerald-500/20"
                      >
                        Submit Chapter Assessment (Required: ≥ 50%)
                      </button>
                    ) : (
                      <div className="flex flex-wrap items-center gap-3 w-full justify-between">
                        {passedChapters[activeLesson.id] ? (
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="text-xs font-bold text-emerald-400">
                              🏆 Score: {chapterScores[activeLesson.id] || 100}% — PASSED! Next Chapter is Unlocked.
                            </span>
                            {nextTopic && (
                              <button
                                type="button"
                                onClick={() => openTopic(nextTopic.id)}
                                className="rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 shadow-md shadow-emerald-500/20"
                              >
                                Advance to Next Chapter: {nextTopic.title} →
                              </button>
                            )}
                          </div>
                        ) : (
                          <div className="flex flex-wrap items-center gap-3">
                            {(quizAttempts[activeLesson.id] || 0) < 2 ? (
                              <>
                                <span className="text-xs text-amber-300 font-semibold">
                                  Score: {chapterScores[activeLesson.id] || 0}% (Failed Attempt 1 of 2. Required: ≥50%)
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleRetryQuiz(activeLesson.id)}
                                  className="rounded-xl bg-amber-500 px-5 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400 shadow-md"
                                >
                                  Retry Assessment (Attempt 2)
                                </button>
                              </>
                            ) : (
                              <>
                                <span className="text-xs text-rose-300 font-semibold">
                                  ⛔ Failed 2 attempts (Score: {chapterScores[activeLesson.id] || 0}%). You must re-watch the video 100% to unlock another attempt.
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleCompleteVideo(activeLesson.id)}
                                  className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
                                >
                                  Re-Watch & Unlock Test ↺
                                </button>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* AUTHORITATIVE REFERENCE STANDARDS */}
            <div className="mt-8 border-t border-slate-800/80 pt-6">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Authoritative Primary Standards & Specifications
              </span>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {ENGINEERING_REFERENCES.filter(r => activeLesson.referenceIds.includes(r.id)).map(ref => (
                  <a
                    key={ref.id}
                    href={ref.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2 text-xs text-emerald-300 transition-all hover:border-emerald-400 hover:bg-slate-900 hover:text-white shadow-sm"
                  >
                    <span className="font-bold text-slate-200">{ref.publisher}:</span>
                    <span>{ref.title.split(',')[0]}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* BOTTOM TOPIC NAVIGATION FOOTER */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-6">
              <div>
                {prevTopic ? (
                  <button
                    type="button"
                    onClick={() => openTopic(prevTopic.id)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-slate-700 hover:text-white shadow-sm transition-all"
                  >
                    <ChevronRight className="h-4 w-4 rotate-180 text-emerald-400" aria-hidden="true" />
                    <span>Previous: {prevTopic.title}</span>
                  </button>
                ) : <div />}
              </div>

              <button
                type="button"
                onClick={closeTopic}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-xs font-bold text-slate-100 hover:border-emerald-400 hover:bg-slate-700 shadow-sm transition-all"
              >
                <ArrowLeft className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>Back to All Topics</span>
              </button>

              <div>
                {nextTopic ? (
                  passedChapters[activeLesson.id] ? (
                    <button
                      type="button"
                      onClick={() => openTopic(nextTopic.id)}
                      className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2.5 text-xs font-semibold text-emerald-300 hover:border-emerald-400 hover:text-white shadow-sm transition-all"
                    >
                      <span>Next: {nextTopic.title}</span>
                      <ChevronRight className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/40 px-4 py-2.5 text-xs font-medium text-slate-500 cursor-not-allowed opacity-60"
                      title="Next chapter is locked until you pass the current chapter test with ≥ 50%"
                    >
                      <Lock className="h-3.5 w-3.5 text-slate-500" />
                      <span>Next Chapter Locked (Pass with ≥50%)</span>
                    </button>
                  )
                ) : <div />}
              </div>
            </div>
          </article>
        )) : (
          /* TOPICS GRID VIEW */
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <h2 className="text-base font-semibold text-white">1. Software Engineering Topics & Curriculum</h2>
                <p className="mt-1 text-xs text-slate-400">
                  Click any topic to redirect to its dedicated deep-dive view. Inside each topic, you can click "Back to Topics" at any time.
                </p>
              </div>
              <span className="font-mono text-xs text-slate-500">
                {filteredLessons.length} of {ENGINEERING_LESSONS.length} topics
              </span>
            </div>

            {/* Stage Filter Tabs & Search */}
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <div className="relative min-w-[14rem] flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search 31 concepts (e.g. SOLID, Kafka, OAuth, Docker, SRE, Cache)..."
                  aria-label="Search curriculum concepts"
                  className="min-h-10 w-full rounded-md border border-slate-800 bg-slate-900/80 pl-9 pr-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['All', ...ENGINEERING_STAGES.map(s => s.title)].map(stage => {
                  const active = selectedStage === stage;
                  return (
                    <button
                      key={stage}
                      type="button"
                      onClick={() => setSelectedStage(stage)}
                      aria-pressed={active}
                      className={`min-h-8 rounded-md border px-2.5 text-xs font-medium transition-colors ${
                        active
                          ? 'border-emerald-400/50 bg-emerald-400/10 text-emerald-300'
                          : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      {stage}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Topics Grid across 6 Stages */}
            <div className="space-y-6">
              {ENGINEERING_STAGES.filter(
                stage => selectedStage === 'All' || selectedStage === stage.title
              ).map(stage => {
                const stageLessons = filteredLessons.filter(l => l.stage === stage.title);
                if (stageLessons.length === 0) return null;
                const theme = STAGE_THEMES[stage.title] || STAGE_THEMES['SDLC & Requirements'];
                const StageIcon = theme.icon;

                return (
                  <div key={stage.title} className="rounded-2xl border border-slate-800/80 bg-slate-900/30 p-5 sm:p-6 backdrop-blur-sm shadow-lg">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/70 pb-3">
                      <div className="flex items-center gap-3">
                        <div className={`flex h-8 w-8 items-center justify-center rounded-xl border ${theme.badgeBorder} ${theme.badgeBg} ${theme.badgeText}`}>
                          <StageIcon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className={`text-xs font-bold uppercase tracking-wider ${theme.badgeText}`}>
                            {stage.title}
                          </h3>
                          <p className="mt-0.5 text-[11px] text-slate-400">{stage.description}</p>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] text-slate-400 rounded-lg bg-slate-950 px-2.5 py-1 border border-slate-800">
                        {stageLessons.length} topics
                      </span>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {stageLessons.map(lesson => {
                        const isMastered = Boolean(masteredLessons[lesson.id]);
                        const isPassed = Boolean(passedChapters[lesson.id]);
                        const globalIdx = ENGINEERING_LESSONS.findIndex(l => l.id === lesson.id);
                        const isUnlocked = isChapterUnlocked(globalIdx);

                        return (
                          <button
                            key={lesson.id}
                            type="button"
                            onClick={() => openTopic(lesson.id)}
                            className={`group relative flex min-h-28 flex-col justify-between rounded-xl border p-4 text-left transition-all duration-200 ${
                              !isUnlocked
                                ? 'border-slate-800/40 bg-slate-900/25 opacity-60 cursor-not-allowed'
                                : `border-slate-800/90 bg-slate-900/50 hover:-translate-y-1 ${theme.cardBorderHover} hover:bg-slate-900/90 hover:shadow-xl`
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-[10px] text-slate-500">
                                  #{String(globalIdx + 1).padStart(2, '0')}
                                </span>
                                <div className="flex items-center gap-1.5">
                                  {!isUnlocked && (
                                    <span className="flex items-center gap-1 rounded-md bg-slate-800/80 px-1.5 py-0.5 text-[9px] font-semibold text-slate-400 border border-slate-700/60">
                                      <Lock className="h-2.5 w-2.5 text-amber-400/80" /> Locked
                                    </span>
                                  )}
                                  {isPassed && (
                                    <span className="flex items-center gap-1 rounded-md bg-emerald-500/15 border border-emerald-500/30 px-1.5 py-0.5 text-[9px] font-semibold text-emerald-300">
                                      <Check className="h-2.5 w-2.5" /> Passed
                                    </span>
                                  )}
                                  {lesson.youtubeVideoId && isUnlocked && !isPassed && (
                                    <span className={`flex items-center gap-1 rounded-md ${theme.badgeBg} ${theme.badgeBorder} border px-1.5 py-0.5 text-[9px] font-semibold ${theme.badgeText}`} title="Includes on-screen video lecture">
                                      <Video className="h-2.5 w-2.5" /> Video
                                    </span>
                                  )}
                                </div>
                              </div>
                              <span className="mt-2 block text-xs font-semibold text-slate-100 group-hover:text-emerald-300 transition-colors">
                                {lesson.title}
                              </span>
                              <span className="mt-1 block text-[11px] leading-4 text-slate-400 line-clamp-2">
                                {lesson.summary}
                              </span>
                            </div>

                            <div className="mt-3 flex items-center justify-between text-[10px] font-semibold border-t border-slate-800/60 pt-2.5">
                              {isUnlocked ? (
                                <span className="flex items-center gap-1 text-emerald-400 opacity-90 transition-opacity group-hover:opacity-100">
                                  <span>Watch Video & Test</span>
                                  <ChevronRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                                </span>
                              ) : (
                                <span className="flex items-center gap-1 text-slate-500">
                                  <Lock className="h-3 w-3 text-slate-500" />
                                  <span>Pass Ch #{globalIdx} First</span>
                                </span>
                              )}
                              {lesson.videoChannel && (
                                <span className="font-mono text-[9px] text-slate-500 truncate max-w-[110px]" title={lesson.videoChannel}>
                                  {lesson.videoChannel.split(' / ')[0]}
                                </span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* SECTION 2: Multi-Paradigm Project Structure Studio */}
      <section id="project-structure-section" className="mb-14 scroll-mt-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-base font-semibold text-white">2. Interactive Project Structure Studio</h2>
            <p className="mt-1 text-xs text-slate-400">
              Explore 3 production software architectures. Click any folder or file to inspect architectural boundaries, dependency directions, and code blueprints.
            </p>
          </div>
        </div>

        {/* Structure Selector Tabs */}
        <div className="mb-5 flex flex-wrap gap-2">
          {PROJECT_STRUCTURES.map((struct, idx) => {
            const active = activeStructureIndex === idx;
            return (
              <button
                key={struct.id}
                type="button"
                onClick={() => handleSelectStructure(idx)}
                aria-pressed={active}
                className={`flex items-center gap-2 rounded-lg border px-3.5 py-2 text-left text-xs transition-all duration-200 ${
                  active
                    ? 'se-active-pulse border-emerald-400 bg-emerald-950/40 text-white'
                    : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <FolderOpen className={`h-4 w-4 ${active ? 'text-emerald-400' : 'text-slate-500'}`} aria-hidden="true" />
                <div>
                  <div className="font-semibold">{struct.name}</div>
                  <div className="text-[10px] text-slate-500">{struct.tagline}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Tree & Detail Inspector */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)]">
          <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between border-b border-slate-800/80 pb-3">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                <Terminal className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>{currentStructure.root.label}</span>
              </div>
              <span className="text-[10px] text-slate-500">Click folders to expand, click files to inspect</span>
            </div>

            <div role="tree" aria-label="Project Structure Hierarchy" className="space-y-1">
              <ProjectTreeNodeComponent
                node={currentStructure.root}
                depth={0}
                selectedId={selectedProjectNode.id}
                expandedFolders={expandedFolders}
                onToggleFolder={toggleFolder}
                onSelectNode={setSelectedProjectNode}
              />
            </div>
          </div>

          <article
            key={selectedProjectNode.id}
            aria-live="polite"
            className="diagram-reveal flex flex-col rounded-xl border border-slate-800 bg-slate-900/60 p-5"
          >
            <div className="flex items-center gap-2 text-emerald-300">
              {selectedProjectNode.kind === 'folder' ? (
                <Folder className="h-4 w-4" aria-hidden="true" />
              ) : (
                <FileCode2 className="h-4 w-4" aria-hidden="true" />
              )}
              <span className="text-[11px] font-semibold uppercase tracking-wider">
                {selectedProjectNode.kind === 'folder' ? 'Directory Architecture' : 'Source File Specification'}
              </span>
            </div>

            <h3 className="mt-3 font-mono text-sm font-semibold text-white">{selectedProjectNode.label}</h3>
            <p className="mt-2 text-xs leading-5 text-slate-300">{selectedProjectNode.explanation}</p>

            {selectedProjectNode.architecturalRules && (
              <div className="mt-4 space-y-2 border-t border-slate-800/80 pt-3">
                <div className="rounded-md border border-emerald-500/20 bg-emerald-500/5 p-2.5">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                    ✓ What belongs here
                  </span>
                  <p className="mt-0.5 text-xs text-slate-300">{selectedProjectNode.architecturalRules.whatBelongs}</p>
                </div>
                <div className="rounded-md border border-rose-500/20 bg-rose-500/5 p-2.5">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-rose-400">
                    ✕ What does NOT belong here
                  </span>
                  <p className="mt-0.5 text-xs text-slate-300">{selectedProjectNode.architecturalRules.whatDoesNot}</p>
                </div>
              </div>
            )}

            {selectedProjectNode.codePreview && (
              <div className="mt-4 border-t border-slate-800/80 pt-3">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Implementation Code Blueprint
                </span>
                <pre className="mt-2 max-h-64 overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-3 font-mono text-xs leading-5 text-emerald-200">
                  <code>{selectedProjectNode.codePreview}</code>
                </pre>
              </div>
            )}
          </article>
        </div>
      </section>

      {/* SECTION 3: Interactive Animated Flowchart & Simulation Lab */}
      <section id="flowchart-lab-section" className="mb-14 scroll-mt-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-base font-semibold text-white">3. Interactive Animated Flowchart & Simulation Studio</h2>
            <p className="mt-1 text-xs text-slate-400">
              Learn algorithmic control flow, distributed circuit breaking, PKCE authentication, and Canary deployment pipelines with active scenario simulation and flowing packet animations.
            </p>
          </div>
        </div>

        {/* Flowchart Switcher Tabs */}
        <div className="mb-5 flex flex-wrap gap-2">
          {INTERACTIVE_FLOWCHARTS.map((flow, idx) => {
            const active = activeFlowIndex === idx;
            return (
              <button
                key={flow.id}
                type="button"
                onClick={() => handleSelectFlowchart(idx)}
                aria-pressed={active}
                className={`flex items-center gap-2 rounded-lg border px-3.5 py-2 text-left text-xs transition-all duration-200 ${
                  active
                    ? 'se-active-pulse border-emerald-400 bg-emerald-950/40 text-white'
                    : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <GitBranch className={`h-4 w-4 ${active ? 'text-emerald-400' : 'text-slate-500'}`} aria-hidden="true" />
                <div>
                  <div className="font-semibold">{flow.name}</div>
                  <div className="text-[10px] text-slate-500">{flow.category}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Simulation Control Bar */}
        <div className="mb-6 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Run Simulation Scenarios:
              </span>
              {currentFlowchart.scenarios.map(scen => {
                const active = activeScenarioId === scen.id;
                return (
                  <button
                    key={scen.id}
                    type="button"
                    onClick={() => runScenario(scen.id)}
                    aria-pressed={active}
                    className={`flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                      active
                        ? 'border-emerald-400 bg-emerald-400/20 text-white'
                        : 'border-slate-700 bg-slate-800/80 text-slate-300 hover:border-slate-500 hover:text-white'
                    }`}
                  >
                    <Play className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                    <span>{scen.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleStepBack}
                aria-label="Previous step in flow"
                className="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white"
              >
                ◀ Step Back
              </button>
              <button
                type="button"
                onClick={handleStepForward}
                aria-label="Next step in flow"
                className="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white"
              >
                Step Forward ▶
              </button>
              <button
                type="button"
                onClick={resetFlow}
                aria-label="Reset simulation"
                className="rounded-md border border-slate-700 bg-slate-800 p-1.5 text-slate-300 hover:bg-slate-700 hover:text-white"
                title="Reset Flow"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {currentScenario && (
            <div
              className={`mt-3 flex items-start gap-2.5 rounded-lg border p-3 text-xs ${
                currentScenario.resultType === 'success'
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                  : currentScenario.resultType === 'warning'
                  ? 'border-amber-500/40 bg-amber-500/10 text-amber-200'
                  : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
              }`}
            >
              <Activity className="mt-0.5 h-4 w-4 shrink-0 animate-pulse" aria-hidden="true" />
              <div>
                <span className="font-semibold">{currentScenario.name}: </span>
                <span>{currentScenario.resultText}</span>
              </div>
            </div>
          )}
        </div>

        {/* Flowchart Visual Grid & Node Inspector */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)]">
          <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4 sm:p-6">
            <div className="flex flex-col items-center space-y-1">
              {currentFlowchart.nodes.map((node, nIdx) => {
                const isSelected = selectedFlowNode.id === node.id;
                const isInScenario = currentScenario?.activePath.includes(node.id);
                const isDecision = node.kind === 'decision';
                const isEnd = node.kind === 'end';
                const isStart = node.kind === 'start';

                return (
                  <React.Fragment key={node.id}>
                    {nIdx > 0 && (
                      <div className="flex flex-col items-center py-0.5">
                        <div className={`h-4 w-0.5 ${isInScenario ? 'bg-emerald-400' : 'bg-slate-700'}`} />
                        <div className={`se-packet h-1.5 w-1.5 rounded-full ${isInScenario ? 'bg-emerald-400' : 'bg-slate-600'}`} />
                        <ArrowDown className={`h-3.5 w-3.5 ${isInScenario ? 'text-emerald-400' : 'text-slate-600'}`} aria-hidden="true" />
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedFlowNode(node);
                        setIsAutoPlaying(false);
                      }}
                      aria-pressed={isSelected}
                      className={`group relative min-h-11 w-full max-w-md border px-4 py-2.5 text-center text-xs font-medium transition-all duration-200 hover:scale-[1.01] ${
                        isDecision
                          ? 'rounded-2xl border-dashed'
                          : isEnd || isStart
                          ? 'rounded-full'
                          : 'rounded-lg'
                      } ${
                        isSelected
                          ? 'se-active-pulse border-emerald-400 bg-emerald-500/20 text-white'
                          : isInScenario
                          ? 'border-emerald-500/60 bg-emerald-950/40 text-emerald-100'
                          : 'border-slate-700/80 bg-slate-950 text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      <div className="flex items-center justify-center gap-2">
                        {isDecision && (
                          <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[9px] font-mono uppercase text-amber-300">
                            Decision
                          </span>
                        )}
                        <span>{node.label}</span>
                      </div>
                    </button>
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          <article
            key={selectedFlowNode.id}
            aria-live="polite"
            className="diagram-reveal flex flex-col rounded-xl border border-slate-800 bg-slate-900/60 p-5"
          >
            <div className="flex items-center gap-2 text-emerald-300">
              <Network className="h-4 w-4" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-wider">
                Flowchart Node Inspector ({selectedFlowNode.kind})
              </span>
            </div>

            <h3 className="mt-3 text-base font-semibold text-white">{selectedFlowNode.label}</h3>
            <p className="mt-2 text-xs leading-5 text-slate-300">{selectedFlowNode.explanation}</p>

            {selectedFlowNode.dataContract && (
              <div className="mt-4 border-t border-slate-800/80 pt-3">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Data Contract / Protocol Schema
                </span>
                <pre className="mt-1.5 overflow-x-auto rounded border border-slate-800 bg-slate-950 p-2.5 font-mono text-xs text-emerald-300">
                  <code>{selectedFlowNode.dataContract}</code>
                </pre>
              </div>
            )}

            {selectedFlowNode.edgeCases && (
              <div className="mt-3 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                  ⚠️ Edge Cases & Failure Mitigation
                </span>
                <p className="mt-1 text-xs text-amber-200/90">{selectedFlowNode.edgeCases}</p>
              </div>
            )}
          </article>
        </div>
      </section>

      {/* SECTION 4: Interactive UML Sequence Diagram Studio */}
      <section id="sequence-diagram-section" className="mb-14 scroll-mt-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-base font-semibold text-white">4. Interactive UML Sequence Diagram Studio</h2>
            <p className="mt-1 text-xs text-slate-400">
              Trace chronological message passing, asynchronous events, and error returns across distributed microservices.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 sm:p-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-semibold text-white">{ORDER_SEQUENCE_DIAGRAM.title}</h3>
              <p className="mt-1 text-xs text-slate-400">{ORDER_SEQUENCE_DIAGRAM.description}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveSeqMsgIdx(prev => (prev > 0 ? prev - 1 : 0))}
                disabled={activeSeqMsgIdx === 0}
                className="rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-slate-200 hover:bg-slate-700 disabled:opacity-40"
              >
                ◀ Prev Message
              </button>
              <span className="font-mono text-xs text-slate-400">
                {activeSeqMsgIdx + 1} / {ORDER_SEQUENCE_DIAGRAM.messages.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveSeqMsgIdx(prev => (prev < ORDER_SEQUENCE_DIAGRAM.messages.length - 1 ? prev + 1 : prev))}
                disabled={activeSeqMsgIdx === ORDER_SEQUENCE_DIAGRAM.messages.length - 1}
                className="rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-slate-200 hover:bg-slate-700 disabled:opacity-40"
              >
                Next Message ▶
              </button>
            </div>
          </div>

          {/* Sequence Lifelines Bar */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6 mb-6">
            {ORDER_SEQUENCE_DIAGRAM.lifelines.map(lifeline => {
              const isSource = activeSeqMsg.from === lifeline.id;
              const isTarget = activeSeqMsg.to === lifeline.id;
              const isActive = isSource || isTarget;

              return (
                <div
                  key={lifeline.id}
                  className={`rounded-lg border p-3 text-center transition-all duration-200 ${
                    isActive
                      ? 'border-emerald-400 bg-emerald-950/40 text-emerald-100 shadow-md'
                      : 'border-slate-800 bg-slate-950 text-slate-400'
                  }`}
                >
                  <div className="text-xs font-semibold">{lifeline.name}</div>
                  <div className="text-[10px] text-slate-500">{lifeline.role}</div>
                  {isActive && (
                    <span className={`mt-1 inline-block rounded px-1.5 py-0.5 text-[9px] uppercase font-mono ${
                      isSource ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'
                    }`}>
                      {isSource ? 'Sender' : 'Receiver'}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Chronological Messages Timeline */}
          <div className="space-y-2 border-t border-slate-800 pt-4">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Message Sequence Step Details:
            </span>
            <div className="grid gap-2">
              {ORDER_SEQUENCE_DIAGRAM.messages.map((msg, idx) => {
                const isSelected = activeSeqMsgIdx === idx;
                return (
                  <button
                    key={msg.id}
                    type="button"
                    onClick={() => setActiveSeqMsgIdx(idx)}
                    className={`flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3 text-left text-xs transition-all duration-200 ${
                      isSelected
                        ? 'se-active-pulse border-emerald-400 bg-emerald-950/30 text-white'
                        : 'border-slate-800/80 bg-slate-900/40 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] text-slate-500">#{idx + 1}</span>
                      <span className="font-semibold text-slate-100">{msg.label}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400">
                      <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] uppercase">
                        {msg.type}
                      </span>
                      <span>{msg.detail}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: System Design Capacity Estimator */}
      <section id="capacity-calculator-section" className="mb-14 scroll-mt-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-base font-semibold text-white">5. System Design Capacity & Sizing Calculator</h2>
            <p className="mt-1 text-xs text-slate-400">
              Perform back-of-the-envelope calculations for QPS, peak volume, 5-year storage retention, bandwidth, and cache RAM requirements.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 sm:p-6">
          {/* Preset Buttons */}
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-400">Load Architectural Preset:</span>
            {CAPACITY_PRESETS.map(preset => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyCapacityPreset(preset)}
                className="rounded-md border border-slate-700 bg-slate-800/90 px-3 py-1 text-xs font-medium text-slate-200 hover:border-emerald-400 hover:text-white"
              >
                {preset.name}
              </button>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Input Sliders */}
            <div className="space-y-4 rounded-lg border border-slate-800 bg-slate-950/60 p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Workload Parameters
              </h4>

              <div>
                <div className="flex justify-between text-xs text-slate-300 mb-1">
                  <span>Daily Active Users (DAU)</span>
                  <span className="font-mono text-emerald-300">{dau.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="100000"
                  max="100000000"
                  step="500000"
                  value={dau}
                  onChange={e => setDau(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-300 mb-1">
                  <span>Reads Per User / Day</span>
                  <span className="font-mono text-emerald-300">{readsPerUser}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="200"
                  value={readsPerUser}
                  onChange={e => setReadsPerUser(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-300 mb-1">
                  <span>Writes Per User / Day</span>
                  <span className="font-mono text-emerald-300">{writesPerUser}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={writesPerUser}
                  onChange={e => setWritesPerUser(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-300 mb-1">
                  <span>Avg Payload Size (KB)</span>
                  <span className="font-mono text-emerald-300">{payloadSizeKb} KB</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={payloadSizeKb}
                  onChange={e => setPayloadSizeKb(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>
            </div>

            {/* Calculated Metrics Cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3.5">
                <span className="text-[10px] uppercase tracking-wider text-slate-500">Read Throughput</span>
                <div className="mt-1 font-mono text-lg font-bold text-emerald-300">
                  {capacityMetrics.readQps.toLocaleString()} QPS
                </div>
                <span className="text-[10px] text-slate-400">Peak (2.5x): {capacityMetrics.peakReadQps.toLocaleString()} QPS</span>
              </div>

              <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3.5">
                <span className="text-[10px] uppercase tracking-wider text-slate-500">Write Throughput</span>
                <div className="mt-1 font-mono text-lg font-bold text-amber-300">
                  {capacityMetrics.writeQps.toLocaleString()} QPS
                </div>
                <span className="text-[10px] text-slate-400">Peak (2.5x): {capacityMetrics.peakWriteQps.toLocaleString()} QPS</span>
              </div>

              <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3.5">
                <span className="text-[10px] uppercase tracking-wider text-slate-500">Storage Ingestion</span>
                <div className="mt-1 font-mono text-lg font-bold text-cyan-300">
                  {capacityMetrics.dailyStorageGb} GB/day
                </div>
                <span className="text-[10px] text-slate-400">5-Year Total: {capacityMetrics.fiveYearStorageTb} TB</span>
              </div>

              <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3.5">
                <span className="text-[10px] uppercase tracking-wider text-slate-500">Cache Memory (80/20)</span>
                <div className="mt-1 font-mono text-lg font-bold text-purple-300">
                  {capacityMetrics.cacheRamGb} GB RAM
                </div>
                <span className="text-[10px] text-slate-400">Egress: {capacityMetrics.egressMbps} Mbps</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Gang of Four Design Patterns Lab */}
      <section id="design-patterns-section" className="mb-14 scroll-mt-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-base font-semibold text-white">6. Interactive Design Patterns Lab (GoF)</h2>
            <p className="mt-1 text-xs text-slate-400">
              Compare common code smells and anti-patterns with clean, decoupled design pattern solutions.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 sm:p-6">
          {/* Pattern Tabs */}
          <div className="mb-5 flex flex-wrap gap-2">
            {DESIGN_PATTERNS_CATALOG.map(pattern => {
              const active = selectedPatternId === pattern.id;
              return (
                <button
                  key={pattern.id}
                  type="button"
                  onClick={() => setSelectedPatternId(pattern.id)}
                  aria-pressed={active}
                  className={`rounded-lg border px-3.5 py-2 text-left text-xs transition-all duration-200 ${
                    active
                      ? 'se-active-pulse border-emerald-400 bg-emerald-950/40 text-white font-semibold'
                      : 'border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <div>{pattern.name}</div>
                  <div className="text-[10px] text-slate-500">{pattern.category}</div>
                </button>
              );
            })}
          </div>

          <article key={activePattern.id} className="diagram-reveal space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-semibold text-white">{activePattern.name}</h3>
                <p className="mt-0.5 text-xs text-slate-400">{activePattern.problemDescription}</p>
              </div>

              {/* Code Toggle: Problem vs Solution */}
              <div className="flex rounded-lg border border-slate-800 bg-slate-950 p-1">
                <button
                  type="button"
                  onClick={() => setPatternTab('problem')}
                  className={`rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
                    patternTab === 'problem' ? 'bg-rose-500/20 text-rose-300' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Anti-Pattern (Before)
                </button>
                <button
                  type="button"
                  onClick={() => setPatternTab('solution')}
                  className={`rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
                    patternTab === 'solution' ? 'bg-emerald-500/20 text-emerald-300' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Design Pattern (After)
                </button>
              </div>
            </div>

            {/* Code Block */}
            <pre className="max-h-72 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-5 text-emerald-200">
              <code>{patternTab === 'solution' ? activePattern.afterCode : activePattern.beforeCode}</code>
            </pre>

            {/* Benefits */}
            <div className="flex flex-wrap gap-2 pt-2">
              {activePattern.keyBenefits.map((b, bIdx) => (
                <span key={bIdx} className="flex items-center gap-1 rounded bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-300">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{b}</span>
                </span>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* SECTION 7: STRIDE Threat Modeling Lab */}
      <section id="stride-threat-section" className="mb-14 scroll-mt-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-base font-semibold text-white">7. Interactive STRIDE Threat Modeling Lab</h2>
            <p className="mt-1 text-xs text-slate-400">
              Evaluate system vulnerabilities using Microsoft\'s STRIDE framework. Click any letter to inspect attack vectors, defense controls, and test specifications.
            </p>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {STRIDE_MATRIX.map(item => {
            const active = selectedStrideLetter === item.letter;
            return (
              <button
                key={item.letter}
                type="button"
                onClick={() => setSelectedStrideLetter(item.letter)}
                aria-pressed={active}
                className={`flex flex-col items-center justify-center rounded-xl border p-4 text-center transition-all duration-200 ${
                  active
                    ? 'se-active-pulse border-rose-400 bg-rose-950/40 text-white'
                    : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <span className="font-mono text-2xl font-bold text-rose-400">{item.letter}</span>
                <span className="mt-1 text-xs font-semibold">{item.name}</span>
                <span className="mt-0.5 text-[9px] text-slate-500">{item.threatCategory.split('&')[0]}</span>
              </button>
            );
          })}
        </div>

        <article
          key={activeStrideItem.letter}
          aria-live="polite"
          className="diagram-reveal rounded-xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-rose-400">
                STRIDE Category: {activeStrideItem.threatCategory}
              </span>
              <h3 className="mt-1 text-lg font-semibold text-white">
                {activeStrideItem.letter} — {activeStrideItem.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={triggerAttackSim}
              disabled={attackSimulationState !== 'idle'}
              className="flex items-center gap-1.5 rounded-md border border-rose-500/40 bg-rose-500/10 px-3.5 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 disabled:opacity-50"
            >
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Simulate Attack & Defense Verification</span>
            </button>
          </div>

          {attackSimulationState === 'scanning' && (
            <div className="mt-4 flex items-center gap-3 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200">
              <div className="se-radar h-4 w-4 rounded-full border border-amber-400 border-t-transparent" />
              <span>Simulating adversary attack vector against API trust boundaries...</span>
            </div>
          )}
          {attackSimulationState === 'blocked' && (
            <div className="mt-4 flex items-center gap-3 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-200">
              <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>Attack intercepted and mitigated! Security controls successfully enforced.</span>
            </div>
          )}

          <div className="mt-4 grid gap-6 md:grid-cols-2">
            <div>
              <h4 className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Threat Definition</h4>
              <p className="mt-1 text-xs leading-5 text-slate-300">{activeStrideItem.definition}</p>

              <h4 className="mt-4 text-[10px] font-semibold uppercase tracking-wider text-rose-400">
                Realistic Attack Vector
              </h4>
              <p className="mt-1 text-xs leading-5 text-slate-300">{activeStrideItem.attackVector}</p>
            </div>

            <div>
              <h4 className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                Recommended Defensive Controls
              </h4>
              <ul className="mt-2 space-y-1.5">
                {activeStrideItem.defensiveControls.map((ctrl, cIdx) => (
                  <li key={cIdx} className="flex items-start gap-2 text-xs leading-5 text-slate-300">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span>{ctrl}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-4 border-t border-slate-800/80 pt-3">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Automated Security Verification Test Specification
            </span>
            <pre className="mt-2 overflow-x-auto rounded border border-slate-800 bg-slate-950 p-2.5 font-mono text-xs text-cyan-200">
              <code>{activeStrideItem.verificationTest}</code>
            </pre>
          </div>
        </article>
      </section>

      {/* SECTION 8: Cloud-Native System Design Tiers */}
      <section id="cloud-architecture-section" className="mb-14 scroll-mt-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-base font-semibold text-white">8. Cloud-Native System Design & Architecture Tiers</h2>
            <p className="mt-1 text-xs text-slate-400">
              Inspect how high-scale distributed systems separate concerns across edge, gateway, microservice mesh, event streaming, storage, and telemetry tiers.
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)]">
          <div className="space-y-2">
            {CLOUD_ARCHITECTURE_TIERS.map(tier => {
              const active = selectedCloudTier.id === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedCloudTier(tier)}
                  aria-pressed={active}
                  className={`w-full rounded-lg border p-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                    active
                      ? 'se-active-pulse border-cyan-400 bg-cyan-950/30 text-white'
                      : 'border-slate-800 bg-slate-900/40 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold">{tier.name}</span>
                    <span className="text-[10px] text-slate-500">{tier.techStack[0]}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400 line-clamp-1">{tier.role}</p>
                </button>
              );
            })}
          </div>

          <article
            key={selectedCloudTier.id}
            aria-live="polite"
            className="diagram-reveal flex flex-col rounded-xl border border-slate-800 bg-slate-900/60 p-5"
          >
            <div className="flex items-center gap-2 text-cyan-300">
              <Cpu className="h-4 w-4" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-wider">Architecture Tier Details</span>
            </div>

            <h3 className="mt-3 text-base font-semibold text-white">{selectedCloudTier.name}</h3>
            <p className="mt-2 text-xs leading-5 text-slate-300">{selectedCloudTier.role}</p>

            <div className="mt-4 border-t border-slate-800/80 pt-3">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Primary Technologies
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {selectedCloudTier.techStack.map(t => (
                  <span key={t} className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-200">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 space-y-2 border-t border-slate-800/80 pt-3 text-xs leading-5">
              <div>
                <span className="font-semibold text-rose-300">Failure Modes: </span>
                <span className="text-slate-300">{selectedCloudTier.failureModes}</span>
              </div>
              <div>
                <span className="font-semibold text-emerald-300">Scaling Strategy: </span>
                <span className="text-slate-300">{selectedCloudTier.scalingStrategy}</span>
              </div>
              <div>
                <span className="font-semibold text-amber-300">Security Boundary: </span>
                <span className="text-slate-300">{selectedCloudTier.securityBoundary}</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* SECTION 9: Scenario Assessment Quiz */}
      <section id="quiz-assessment-section" className="mb-14 scroll-mt-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-base font-semibold text-white">9. Scenario Assessment & Knowledge Check</h2>
            <p className="mt-1 text-xs text-slate-400">
              Test your engineering problem-solving on realistic production scenarios: CAP theorem, idempotency, SOLID principles, and failure modes.
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {SE_QUIZ_QUESTIONS.map((q, qIdx) => {
            const selectedOptId = quizAnswers[q.id];
            const selectedOpt = q.options.find(o => o.id === selectedOptId);

            return (
              <div key={q.id} className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 sm:p-6">
                <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                  <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Scenario #{qIdx + 1}</span>
                </div>

                <p className="mt-2 text-xs font-mono leading-5 text-slate-300 bg-slate-950 p-3 rounded-lg border border-slate-800/80">
                  {q.scenario}
                </p>

                <h4 className="mt-3 text-sm font-semibold text-white">{q.question}</h4>

                <div className="mt-3 space-y-2">
                  {q.options.map(opt => {
                    const isChosen = selectedOptId === opt.id;
                    let style = 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700';
                    if (selectedOptId) {
                      if (opt.isCorrect) {
                        style = 'border-green-600/60 bg-green-500/15 text-green-800 dark:border-green-500 dark:bg-green-500/15 dark:text-green-300 font-semibold';
                      } else if (isChosen && !opt.isCorrect) {
                        style = 'border-rose-600/60 bg-rose-500/15 text-rose-800 dark:border-rose-500 dark:bg-rose-500/15 dark:text-rose-300 font-semibold';
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectQuizOption(q.id, opt.id)}
                        className={`w-full rounded-lg border p-3 text-left text-xs transition-colors ${style}`}
                      >
                        <div className="flex items-start gap-2">
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-current text-[10px]">
                            {isChosen ? '●' : '○'}
                          </span>
                          <span>{opt.text}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {selectedOpt && (
                  <div
                    className={`mt-3 rounded-lg border p-3 text-xs leading-5 ${
                      selectedOpt.isCorrect
                        ? 'border-green-600/40 bg-green-500/10 text-green-800 dark:border-green-500/40 dark:bg-green-500/10 dark:text-green-200'
                        : 'border-amber-600/40 bg-amber-500/10 text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-200'
                    }`}
                  >
                    <span className="font-semibold">{selectedOpt.isCorrect ? '✓ Correct! ' : '✕ Explanation: '}</span>
                    <span>{selectedOpt.explanation}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 10: Verified Standards & Authoritative References */}
      <section className="mb-14 scroll-mt-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-base font-semibold text-white">10. Authoritative Engineering Standards & Guidance</h2>
            <p className="mt-1 text-xs text-slate-400">
              Primary references used to construct this curriculum. Every link points to maintained, authoritative documentation.
            </p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ENGINEERING_REFERENCES.map(ref => (
            <a
              key={ref.id}
              href={ref.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-slate-800 bg-slate-900/40 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:bg-slate-900"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                  {ref.publisher}
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-500 group-hover:text-emerald-300" aria-hidden="true" />
              </div>
              <h3 className="mt-2 text-xs font-semibold text-slate-100 group-hover:text-white">{ref.title}</h3>
              <p className="mt-1 text-[11px] leading-4 text-slate-400">{ref.note}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-5 sm:flex sm:items-center sm:justify-between sm:gap-4">
        <div>
          <h3 className="text-sm font-semibold text-white">Ready to implement in Python, TypeScript, Go, Java, or SQL?</h3>
          <p className="mt-1 text-xs text-slate-400">
            Apply these architectural patterns, clean code principles, and tests in our hands-on interactive coding tracks.
          </p>
        </div>
        <Button
          type="button"
          className="mt-3 shrink-0 sm:mt-0"
          onClick={() => {
            window.location.href = '/';
          }}
        >
          Open LearnProgramming Tracks
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </Page>
  );
};

// --- Recursive Project Tree Node Component ---
const ProjectTreeNodeComponent: React.FC<{
  node: ProjectNode;
  depth: number;
  selectedId: string;
  expandedFolders: Record<string, boolean>;
  onToggleFolder: (id: string) => void;
  onSelectNode: (node: ProjectNode) => void;
}> = ({ node, depth, selectedId, expandedFolders, onToggleFolder, onSelectNode }) => {
  const isFolder = node.kind === 'folder';
  const isExpanded = Boolean(expandedFolders[node.id]);
  const isSelected = selectedId === node.id;

  return (
    <div role="treeitem" aria-selected={isSelected}>
      <button
        type="button"
        onClick={() => {
          onSelectNode(node);
          if (isFolder) onToggleFolder(node.id);
        }}
        aria-pressed={isSelected}
        style={{ paddingLeft: `${depth * 1.25 + 0.5}rem` }}
        className={`flex min-h-8 w-full items-center gap-2 rounded-md pr-2 text-left font-mono text-xs transition-colors ${
          isSelected
            ? 'se-active-pulse bg-emerald-400/15 text-emerald-200 font-semibold'
            : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
        }`}
      >
        {isFolder ? (
          <>
            <ChevronDown
              className={`h-3 w-3 text-slate-500 transition-transform duration-150 ${
                isExpanded ? '' : '-rotate-90'
              }`}
              aria-hidden="true"
            />
            {isExpanded ? (
              <FolderOpen className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            ) : (
              <Folder className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            )}
          </>
        ) : (
          <>
            <span className="w-3" />
            <FileCode2 className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          </>
        )}
        <span className="truncate">{node.label}</span>
      </button>

      {isFolder && isExpanded && node.children && (
        <div className="space-y-0.5">
          {node.children.map(child => (
            <ProjectTreeNodeComponent
              key={child.id}
              node={child}
              depth={depth + 1}
              selectedId={selectedId}
              expandedFolders={expandedFolders}
              onToggleFolder={onToggleFolder}
              onSelectNode={onSelectNode}
            />
          ))}
        </div>
      )}
    </div>
  );
};
