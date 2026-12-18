import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Globe,
  HelpCircle,
  Layers,
  Maximize2,
  Minimize2,
  Play,
  Search,
  Share2,
  Trophy,
  Video,
} from 'lucide-react';
import { SYSTEM_DESIGN_TOPICS, type SystemDesignTopic } from '../data/systemDesign';
import {
  SYSTEM_DESIGN_LESSONS,
  SYSTEM_DESIGN_STAGES,
  type SystemDesignQuestion,
} from '../data/systemDesignLearning';
import { Page, PageHeader } from './ui';

const getYoutubeEmbed = (url: string): string => {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/);
  if (!match) return '';
  const start = new URL(url).searchParams.get('t')?.replace('s', '');
  return `https://www.youtube-nocookie.com/embed/${match[1]}${start ? `?start=${start}&rel=0&modestbranding=1` : '?rel=0&modestbranding=1'}`;
};

const getTopicStage = (topicId: string): string =>
  SYSTEM_DESIGN_STAGES.find(stage => stage.topicIds.includes(topicId))?.title ?? 'System Design';

const getCorrectCount = (answers: Record<string, string>): number =>
  SYSTEM_DESIGN_TOPICS.filter(topic =>
    answers[topic.id] === SYSTEM_DESIGN_LESSONS[topic.id].question.correctOptionId
  ).length;

const QuizQuestionCard: React.FC<{
  question: SystemDesignQuestion;
  number: number;
  selectedOptionId?: string;
  submitted: boolean;
  onSelect: (optionId: string) => void;
}> = ({ question, number, selectedOptionId, submitted, onSelect }) => {
  const isCorrect = selectedOptionId === question.correctOptionId;

  return (
    <article className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-5 sm:p-6">
      <div className="mb-2 flex items-center gap-2 text-xs font-bold text-emerald-400">
        <HelpCircle className="h-4 w-4" aria-hidden="true" />
        <span>Question {number}</span>
      </div>
      <p className="rounded-lg border border-slate-800/80 bg-slate-950 p-3 text-xs leading-5 text-slate-300">
        {question.scenario}
      </p>
      <h4 className="mt-3 text-sm font-semibold text-white">{question.question}</h4>
      <div className="mt-3 space-y-2">
        {question.options.map((option, index) => {
          const isSelected = selectedOptionId === option.id;
          let optionStyle = 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-600';
          if (submitted) {
            if (option.id === question.correctOptionId) {
              optionStyle = 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200';
            } else if (isSelected) {
              optionStyle = 'border-rose-500/60 bg-rose-500/15 text-rose-200';
            } else {
              optionStyle = 'border-slate-800/60 bg-slate-950/40 text-slate-500';
            }
          } else if (isSelected) {
            optionStyle = 'border-cyan-400/60 bg-cyan-500/10 text-cyan-100';
          }

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onSelect(option.id)}
              disabled={submitted}
              aria-pressed={isSelected}
              className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-xs leading-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 disabled:cursor-default ${optionStyle}`}
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current text-[10px] font-bold">
                {submitted && option.id === question.correctOptionId ? <Check className="h-3 w-3" /> : String.fromCharCode(65 + index)}
              </span>
              <span>{option.text}</span>
            </button>
          );
        })}
      </div>
      {submitted && (
        <p
          role="status"
          className={`mt-3 rounded-xl border p-3 text-xs leading-5 ${
            isCorrect
              ? 'border-emerald-500/30 bg-emerald-950/30 text-emerald-100'
              : 'border-amber-500/30 bg-amber-950/20 text-amber-100'
          }`}
        >
          <span className="font-bold">{isCorrect ? 'Correct. ' : 'Review. '}</span>
          {question.explanation}
        </p>
      )}
    </article>
  );
};

export const SystemDesignView: React.FC = () => {
  const [activeTopicId, setActiveTopicId] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    const id = new URLSearchParams(window.location.search).get('topic');
    return SYSTEM_DESIGN_TOPICS.some(topic => topic.id === id) ? id : null;
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [isVideoExpanded, setIsVideoExpanded] = useState(true);
  const [isTheaterMode, setIsTheaterMode] = useState(false);
  const [masteredLessons, setMasteredLessons] = useState<Record<string, boolean>>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const saved = window.localStorage.getItem('devpulse_system_design_mastered');
      const parsed = saved ? JSON.parse(saved) : {};
      return typeof parsed === 'object' && parsed !== null ? parsed : {};
    } catch {
      return {};
    }
  });
  const [lessonAnswers, setLessonAnswers] = useState<Record<string, string>>({});
  const [submittedLessons, setSubmittedLessons] = useState<Record<string, boolean>>({});
  const [assessmentAnswers, setAssessmentAnswers] = useState<Record<string, string>>({});
  const [assessmentSubmitted, setAssessmentSubmitted] = useState(false);

  const masteredCount = SYSTEM_DESIGN_TOPICS.filter(topic => masteredLessons[topic.id]).length;
  const masteryPercentage = Math.round((masteredCount / SYSTEM_DESIGN_TOPICS.length) * 100);
  const activeTopic = SYSTEM_DESIGN_TOPICS.find(topic => topic.id === activeTopicId) ?? null;
  const activeIndex = activeTopic ? SYSTEM_DESIGN_TOPICS.indexOf(activeTopic) : -1;
  const nextTopic = SYSTEM_DESIGN_TOPICS.find(topic => !masteredLessons[topic.id]) ?? null;
  const filteredTopics = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return SYSTEM_DESIGN_TOPICS;
    return SYSTEM_DESIGN_TOPICS.filter(topic =>
      topic.title.toLowerCase().includes(query) ||
      topic.subtopics.some(subtopic => subtopic.title.toLowerCase().includes(query)) ||
      SYSTEM_DESIGN_LESSONS[topic.id].summary.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const openTopic = (topicId: string) => {
    setActiveTopicId(topicId);
    setIsTheaterMode(false);
    setIsVideoExpanded(true);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('topic', topicId);
      window.history.pushState({}, '', url);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const closeTopic = () => {
    setActiveTopicId(null);
    setIsTheaterMode(false);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('topic');
      window.history.pushState({}, '', url);
    }
  };

  const toggleMastery = (topicId: string) => {
    const next = { ...masteredLessons, [topicId]: !masteredLessons[topicId] };
    setMasteredLessons(next);
    try {
      window.localStorage.setItem('devpulse_system_design_mastered', JSON.stringify(next));
    } catch {}
  };

  const copyTopicLink = (topic: SystemDesignTopic) => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.origin + '/system-design');
    url.searchParams.set('topic', topic.id);
    void navigator.clipboard.writeText(url.toString());
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  const submitAssessment = () => {
    const allAnswered = SYSTEM_DESIGN_TOPICS.every(topic => Boolean(assessmentAnswers[topic.id]));
    if (allAnswered) setAssessmentSubmitted(true);
  };

  const resetAssessment = () => {
    setAssessmentAnswers({});
    setAssessmentSubmitted(false);
  };

  const renderTopicCard = (topic: SystemDesignTopic) => {
    const isMastered = Boolean(masteredLessons[topic.id]);
    const guide = SYSTEM_DESIGN_LESSONS[topic.id];
    return (
      <article
        key={topic.id}
        className={`flex min-h-40 flex-col rounded-2xl border bg-slate-900/50 p-4 transition-colors ${
          isMastered ? 'border-emerald-500/40' : 'border-slate-800 hover:border-cyan-500/40'
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <span className="font-mono text-[10px] text-slate-500">#{String(topic.number).padStart(2, '0')}</span>
          {isMastered ? (
            <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-[10px] font-semibold text-emerald-300">
              <CheckCircle2 className="h-3 w-3" /> Mastered
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2 py-1 text-[10px] font-semibold text-slate-400">
              <Video className="h-3 w-3" /> Video + MCQ
            </span>
          )}
        </div>
        <h3 className="mt-3 text-sm font-semibold leading-5 text-slate-100">{topic.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-slate-400">{guide.summary}</p>
        <button
          type="button"
          onClick={() => openTopic(topic.id)}
          className="mt-auto inline-flex items-center gap-1.5 border-t border-slate-800 pt-3 text-left text-xs font-semibold text-emerald-300 transition-colors hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          Watch Video & Test
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </article>
    );
  };

  return (
    <Page width="wide">
      <PageHeader
        eyebrow="System Design Mastery"
        title="System Design & Distributed Architecture"
        description="Build practical systems knowledge through focused video lessons, architecture trade-offs, and topic-by-topic assessments."
        actions={
          <a
            href="/"
            className="inline-flex min-h-8 items-center justify-center rounded-md border border-slate-700 bg-slate-900 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800"
          >
            LearnProgramming
          </a>
        }
      />

      <section className="mb-8 rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900/80 to-slate-950/80 p-5 shadow-xl sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-white">System Design Curriculum Mastery</span>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                {masteredCount} of {SYSTEM_DESIGN_TOPICS.length} Mastered
              </span>
            </div>
            <p className="mt-1.5 max-w-xl text-xs text-slate-400">
              Work through {SYSTEM_DESIGN_TOPICS.length} architecture topics, then check your understanding with a 26-question assessment.
            </p>
          </div>
          {nextTopic && (
            <button
              type="button"
              onClick={() => openTopic(nextTopic.id)}
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-200 transition-colors hover:border-emerald-300 hover:bg-emerald-500/25"
            >
              <Play className="h-3.5 w-3.5 fill-emerald-400" aria-hidden="true" />
              Resume: {nextTopic.title}
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="mt-4 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-800/80">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 transition-all"
              style={{ width: `${masteryPercentage}%` }}
              role="progressbar"
              aria-valuenow={masteryPercentage}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="System design curriculum mastery progress"
            />
          </div>
          <span className="shrink-0 font-mono text-xs font-bold text-emerald-300">{masteryPercentage}%</span>
        </div>
        <nav aria-label="System design sections" className="mt-4 flex flex-wrap gap-2 border-t border-slate-800/80 pt-3 text-xs">
          <span className="self-center text-[10px] font-semibold uppercase tracking-wider text-slate-500">Study:</span>
          <a href="#curriculum-section" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1.5 text-slate-300 hover:border-emerald-400 hover:text-white">
            <Layers className="h-3 w-3 text-emerald-400" /> Curriculum ({SYSTEM_DESIGN_TOPICS.length})
          </a>
          <a href={activeTopic ? '#chapter-assessment-section' : '#quiz-assessment-section'} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1.5 text-slate-300 hover:border-indigo-400 hover:text-white">
            <HelpCircle className="h-3 w-3 text-indigo-400" /> Quiz Assessment
          </a>
        </nav>
      </section>

      {activeTopic ? (
        <article className="rounded-3xl border border-slate-800/80 bg-slate-900/60 p-5 shadow-2xl sm:p-10">
          {(() => {
            const guide = SYSTEM_DESIGN_LESSONS[activeTopic.id];
            const question = guide.question;
            const submitted = Boolean(submittedLessons[activeTopic.id]);
            const answer = lessonAnswers[activeTopic.id];
            const videoEmbed = getYoutubeEmbed(activeTopic.youtubeUrl);

            return (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                  <button
                    type="button"
                    onClick={closeTopic}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/90 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-emerald-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <ArrowLeft className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    Back to All Topics
                  </button>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                      {getTopicStage(activeTopic.id)}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyTopicLink(activeTopic)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/90 px-3 py-1.5 text-xs text-slate-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                    >
                      {copiedLink ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Share2 className="h-3.5 w-3.5" />}
                      {copiedLink ? 'Link Copied!' : 'Share'}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleMastery(activeTopic.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold ${
                        masteredLessons[activeTopic.id]
                          ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                          : 'border-slate-700 bg-slate-800 text-slate-300 hover:border-emerald-500/40 hover:text-white'
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                      {masteredLessons[activeTopic.id] ? 'Topic Mastered' : 'Mark as Mastered'}
                    </button>
                  </div>
                </div>

                <header className="mt-8">
                  <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                    <span className="rounded border border-slate-800 bg-slate-950 px-2 py-0.5 font-bold text-slate-300">
                      MODULE #{String(activeIndex + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-400">{getTopicStage(activeTopic.id)}</span>
                  </div>
                  <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl">{activeTopic.title}</h1>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">{guide.summary}</p>
                </header>

                <section className={`mt-8 rounded-2xl border p-4 shadow-xl transition-all sm:p-6 ${
                  isTheaterMode
                    ? 'border-emerald-500/50 bg-slate-950/95 ring-1 ring-emerald-500/30'
                    : 'border-slate-800/80 bg-slate-950/75'
                }`}>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                        <Video className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="text-xs font-bold uppercase tracking-wider text-white">On-Screen Video Lecture</h2>
                          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">Playable</span>
                        </div>
                        <p className="text-[11px] text-slate-400">Curated lecture for this module</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={activeTopic.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/90 px-3.5 py-1.5 text-xs font-semibold text-slate-200 hover:border-emerald-400 hover:text-white"
                      >
                        Open on YouTube <ExternalLink className="h-3.5 w-3.5 text-emerald-400" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setIsTheaterMode(previous => !previous)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs text-slate-300 hover:text-white"
                      >
                        {isTheaterMode ? <Minimize2 className="h-3.5 w-3.5 text-cyan-400" /> : <Maximize2 className="h-3.5 w-3.5 text-cyan-400" />}
                        {isTheaterMode ? 'Standard' : 'Theater'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsVideoExpanded(previous => !previous)}
                        aria-label={isVideoExpanded ? 'Minimize video player' : 'Expand video player'}
                        className="rounded-xl border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs text-slate-300 hover:text-white"
                      >
                        {isVideoExpanded ? 'Minimize' : 'Expand Video'}
                      </button>
                    </div>
                  </div>
                  {isVideoExpanded ? (
                    videoEmbed ? (
                      <div className={`relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-800/90 bg-black ${
                        isTheaterMode ? 'max-h-[74vh]' : ''
                      }`}>
                        <iframe
                          key={activeTopic.id}
                          src={videoEmbed}
                          title={`${activeTopic.title} video lecture`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          loading="lazy"
                          className="absolute inset-0 h-full w-full border-0"
                        />
                      </div>
                    ) : (
                      <p className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-4 text-xs text-amber-100">
                        This lesson has no embeddable YouTube video. Use “Open on YouTube” to view its resource.
                      </p>
                    )
                  ) : (
                    <div className="flex items-center justify-between rounded-xl border border-slate-800/60 bg-slate-900/40 p-3.5 text-xs text-slate-300">
                      <span className="flex items-center gap-2"><Play className="h-3.5 w-3.5 text-emerald-400" />Video player is minimized.</span>
                      <button type="button" onClick={() => setIsVideoExpanded(true)} className="font-semibold text-emerald-400 hover:underline">Expand Video</button>
                    </div>
                  )}
                </section>

                <section className="mt-8 rounded-2xl border border-slate-800/80 bg-slate-950/60 p-6 text-sm leading-relaxed text-slate-200 sm:p-7">
                  <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                    <Layers className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    Deep Architectural Overview
                  </div>
                  <p className="text-slate-300">{guide.overview}</p>
                </section>

                <section className="mt-8 rounded-2xl border border-slate-800/80 bg-slate-950/40 p-6">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-400">Core Architectural Invariants & Takeaways</h2>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {guide.takeaways.map(takeaway => (
                      <li key={takeaway} className="flex items-start gap-3 rounded-xl border border-slate-800/80 bg-slate-900/70 p-3.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <section className="rounded-2xl border border-cyan-500/20 bg-cyan-950/15 p-5 sm:p-6">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
                      <Globe className="h-4 w-4" aria-hidden="true" />
                      Industry Real-World Architecture
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">{guide.industryExample}</p>
                  </section>
                  <section className="rounded-2xl border border-amber-500/20 bg-amber-950/15 p-5 sm:p-6">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                      <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                      Common Anti-Patterns to Avoid
                    </div>
                    <ul className="mt-3 space-y-2">
                      {guide.antiPatterns.map(pattern => (
                        <li key={pattern} className="text-xs leading-relaxed text-amber-100/90 sm:text-sm">• {pattern}</li>
                      ))}
                    </ul>
                  </section>
                </div>

                <section className="mt-8 rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/30 via-slate-900/50 to-cyan-950/20 p-6 shadow-lg sm:p-7">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Architecture Practice Challenge</span>
                  <p className="mt-3 text-xs font-medium leading-relaxed text-emerald-100/95 sm:text-sm">{guide.practice}</p>
                </section>

                <section id="chapter-assessment-section" className="mt-8 scroll-mt-24 rounded-3xl border border-slate-800/80 bg-slate-950/70 p-5 shadow-xl sm:p-8">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                        <HelpCircle className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h2 className="text-xs font-bold uppercase tracking-wider text-white">Chapter Mastery Assessment (MCQ)</h2>
                        <p className="mt-0.5 text-xs text-slate-400">Choose an answer, submit, and review the explanation.</p>
                      </div>
                    </div>
                    <span className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-300">
                      {submitted ? (answer === question.correctOptionId ? 'Passed' : 'Try again') : '1 question'}
                    </span>
                  </div>
                  <QuizQuestionCard
                    question={question}
                    number={1}
                    selectedOptionId={answer}
                    submitted={submitted}
                    onSelect={optionId => setLessonAnswers(previous => ({ ...previous, [activeTopic.id]: optionId }))}
                  />
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                    {submitted ? (
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedLessons(previous => ({ ...previous, [activeTopic.id]: false }));
                          setLessonAnswers(previous => ({ ...previous, [activeTopic.id]: '' }));
                        }}
                        className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-emerald-400"
                      >
                        Try again
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={!answer}
                        onClick={() => setSubmittedLessons(previous => ({ ...previous, [activeTopic.id]: true }))}
                        className="rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Submit Answer
                      </button>
                    )}
                    <div className="flex gap-2">
                      {activeIndex > 0 && (
                        <button type="button" onClick={() => openTopic(SYSTEM_DESIGN_TOPICS[activeIndex - 1].id)} className="rounded-xl border border-slate-700 px-4 py-2.5 text-xs text-slate-300 hover:border-slate-500">
                          Previous Topic
                        </button>
                      )}
                      {activeIndex < SYSTEM_DESIGN_TOPICS.length - 1 && (
                        <button type="button" onClick={() => openTopic(SYSTEM_DESIGN_TOPICS[activeIndex + 1].id)} className="inline-flex items-center gap-1 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20">
                          Next Topic <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </section>
              </>
            );
          })()}
        </article>
      ) : (
        <>
          <section id="curriculum-section" className="scroll-mt-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-white">System Design Curriculum</h2>
                <p className="mt-1 text-xs text-slate-400">Explore the lessons by architecture stage. Each lesson includes a video, study guide, and MCQ.</p>
              </div>
              <span className="font-mono text-xs text-slate-500">{filteredTopics.length} of {SYSTEM_DESIGN_TOPICS.length} topics</span>
            </div>
            <label className="relative mb-6 block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={event => setSearchQuery(event.target.value)}
                placeholder="Search system design (e.g. caching, sharding, Kafka, CAP)"
                aria-label="Search system design curriculum"
                className="min-h-10 w-full rounded-md border border-slate-800 bg-slate-900/80 pl-9 pr-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400/30"
              />
            </label>

            <div className="space-y-6">
              {SYSTEM_DESIGN_STAGES.map(stage => {
                const stageTopics = stage.topicIds
                  .map(topicId => SYSTEM_DESIGN_TOPICS.find(topic => topic.id === topicId))
                  .filter((topic): topic is SystemDesignTopic =>
                    topic !== undefined && filteredTopics.some(filteredTopic => filteredTopic.id === topic.id)
                  );
                if (!stageTopics.length) return null;
                return (
                  <section key={stage.title} className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 sm:p-6">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                      <div>
                        <h3 className="text-sm font-bold text-cyan-300">{stage.title}</h3>
                        <p className="mt-1 text-xs text-slate-400">{stage.description}</p>
                      </div>
                      <span className="rounded-md border border-slate-800 bg-slate-950 px-2.5 py-1 font-mono text-[10px] text-slate-400">
                        {stageTopics.length} {stageTopics.length === 1 ? 'topic' : 'topics'}
                      </span>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                      {stageTopics.map(renderTopicCard)}
                    </div>
                  </section>
                );
              })}
            </div>
          </section>

          <section id="quiz-assessment-section" className="mt-12 scroll-mt-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <h2 className="text-base font-semibold text-white">System Design Quiz Assessment</h2>
                <p className="mt-1 text-xs text-slate-400">Answer one scenario-based MCQ for each of the 26 topics.</p>
              </div>
              <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-[10px] font-semibold text-indigo-200">
                {assessmentSubmitted
                  ? `Score: ${getCorrectCount(assessmentAnswers)} / ${SYSTEM_DESIGN_TOPICS.length}`
                  : `Answered: ${Object.keys(assessmentAnswers).filter(topicId => assessmentAnswers[topicId]).length} / ${SYSTEM_DESIGN_TOPICS.length}`}
              </span>
            </div>
            <div className="space-y-7">
              {SYSTEM_DESIGN_STAGES.map(stage => (
                <div key={stage.title}>
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-cyan-300">{stage.title}</h3>
                  <div className="space-y-4">
                    {stage.topicIds.map(topicId => {
                      const topic = SYSTEM_DESIGN_TOPICS.find(item => item.id === topicId);
                      if (!topic) return null;
                      return (
                        <div key={topicId}>
                          <p className="mb-2 text-xs font-semibold text-slate-300">{String(topic.number).padStart(2, '0')} · {topic.title}</p>
                          <QuizQuestionCard
                            question={SYSTEM_DESIGN_LESSONS[topicId].question}
                            number={topic.number}
                            selectedOptionId={assessmentAnswers[topicId]}
                            submitted={assessmentSubmitted}
                            onSelect={optionId => setAssessmentAnswers(previous => ({ ...previous, [topicId]: optionId }))}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
              {assessmentSubmitted ? (
                <>
                  <p role="status" className="text-sm font-semibold text-emerald-300">
                    You answered {getCorrectCount(assessmentAnswers)} of {SYSTEM_DESIGN_TOPICS.length} correctly.
                  </p>
                  <button type="button" onClick={resetAssessment} className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-emerald-400">
                    Retake Assessment
                  </button>
                </>
              ) : (
                <>
                  <p className="text-xs text-slate-400">Complete every question to see your score and explanations.</p>
                  <button
                    type="button"
                    onClick={submitAssessment}
                    disabled={SYSTEM_DESIGN_TOPICS.some(topic => !assessmentAnswers[topic.id])}
                    className="rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Submit Assessment
                  </button>
                </>
              )}
            </div>
          </section>
        </>
      )}
    </Page>
  );
};
