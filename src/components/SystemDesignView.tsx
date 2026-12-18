import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Play,
  Search,
  Share2,
  Trophy,
  Video,
} from 'lucide-react';
import { SYSTEM_DESIGN_TOPICS, type SystemDesignTopic } from '../data/systemDesign';
import { Page, PageHeader, Section } from './ui';

const getYoutubeEmbed = (url: string): string => {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/);
  if (!match) return '';
  const start = new URL(url).searchParams.get('t')?.replace('s', '');
  return `https://www.youtube-nocookie.com/embed/${match[1]}${start ? `?start=${start}&rel=0&modestbranding=1` : '?rel=0&modestbranding=1'}`;
};

export const SystemDesignView: React.FC = () => {
  const [activeTopicId, setActiveTopicId] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    const id = new URLSearchParams(window.location.search).get('topic');
    return SYSTEM_DESIGN_TOPICS.some(topic => topic.id === id) ? id : null;
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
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
  const masteredCount = SYSTEM_DESIGN_TOPICS.filter(topic => masteredLessons[topic.id]).length;
  const masteryPercentage = Math.round((masteredCount / SYSTEM_DESIGN_TOPICS.length) * 100);
  const activeTopic = SYSTEM_DESIGN_TOPICS.find(topic => topic.id === activeTopicId) ?? null;
  const activeIndex = activeTopic ? SYSTEM_DESIGN_TOPICS.indexOf(activeTopic) : -1;

  const filteredTopics = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return SYSTEM_DESIGN_TOPICS;
    return SYSTEM_DESIGN_TOPICS.filter(topic =>
      topic.title.toLowerCase().includes(query) ||
      topic.subtopics.some(subtopic => subtopic.title.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  const openTopic = (topicId: string) => {
    setActiveTopicId(topicId);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('topic', topicId);
      window.history.pushState({}, '', url);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const closeTopic = () => {
    setActiveTopicId(null);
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

  const nextTopic = SYSTEM_DESIGN_TOPICS.find(topic => !masteredLessons[topic.id]) ?? null;

  return (
    <Page width="wide">
      <PageHeader
        eyebrow="System Design Mastery"
        title="Distributed Systems & Architecture"
        description="Study 26 core system design topics with playable YouTube lectures and a searchable curriculum."
        actions={
          <a
            href="/software-engineering"
            className="inline-flex min-h-8 items-center justify-center rounded-md border border-slate-700 bg-slate-900 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800"
          >
            Software Engineering
          </a>
        }
      />

      <div className="mb-8 rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                <Trophy className="h-3.5 w-3.5" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-white">Curriculum Mastery</span>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                {masteredCount} of {SYSTEM_DESIGN_TOPICS.length}
              </span>
            </div>
          </div>
          {nextTopic && (
            <button
              type="button"
              onClick={() => openTopic(nextTopic.id)}
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-200 hover:border-emerald-300 hover:bg-emerald-500/25"
            >
              <Play className="h-3.5 w-3.5 fill-emerald-400" />
              Resume: {nextTopic.title}
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        <div className="mt-4 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-800">
            <div className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all" style={{ width: `${masteryPercentage}%` }} />
          </div>
          <span className="font-mono text-xs font-bold text-emerald-300">{masteryPercentage}%</span>
        </div>
      </div>

      {activeTopic ? (
        <article className="rounded-3xl border border-slate-800/80 bg-slate-900/60 p-6 shadow-2xl sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <button
              type="button"
              onClick={closeTopic}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-emerald-400"
            >
              <ArrowLeft className="h-4 w-4 text-emerald-400" />
              Back to All Topics
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => copyTopicLink(activeTopic)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-slate-300 hover:text-white"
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
                    : 'border-slate-700 bg-slate-800 text-slate-300'
                }`}
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                {masteredLessons[activeTopic.id] ? 'Topic Mastered' : 'Mark as Mastered'}
              </button>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
              <span className="rounded border border-slate-800 bg-slate-950 px-2 py-0.5 text-slate-300">MODULE #{String(activeTopic.number).padStart(2, '0')}</span>
            </div>
            <h1 className="mt-3 text-2xl font-bold text-white sm:text-4xl">{activeTopic.title}</h1>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 p-4 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                  <Video className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-white">On-Screen Video Lecture</h2>
                  <p className="text-[11px] text-slate-400">Playable YouTube lecture</p>
                </div>
              </div>
              <a
                href={activeTopic.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-1.5 text-xs font-semibold text-slate-200 hover:border-emerald-400"
              >
                Open on YouTube
                <ExternalLink className="h-3.5 w-3.5 text-emerald-400" />
              </a>
            </div>
            {getYoutubeEmbed(activeTopic.youtubeUrl) && (
              <div className="relative aspect-video overflow-hidden rounded-xl border border-slate-800 bg-black">
                <iframe
                  src={getYoutubeEmbed(activeTopic.youtubeUrl)}
                  title={`${activeTopic.title} Video Lecture`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            )}
          </div>

          <Section title="Subtopics & Study Links" className="mt-8">
            <ul className="space-y-2 border-l border-slate-800 pl-4">
              {activeTopic.subtopics.map((subtopic, index) => (
                <li key={subtopic.title} className="flex items-start gap-2 text-sm text-slate-300">
                  <span className="w-5 shrink-0 font-mono text-xs text-slate-500">{index + 1}.</span>
                  <a
                    href={subtopic.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-1.5 hover:text-cyan-300"
                  >
                    {subtopic.title}
                    <ExternalLink className="mt-0.5 h-3 w-3 shrink-0 text-slate-500" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </Section>

          <div className="mt-8 flex items-center justify-between border-t border-slate-800 pt-5">
            {activeIndex > 0 ? (
              <button type="button" onClick={() => openTopic(SYSTEM_DESIGN_TOPICS[activeIndex - 1].id)} className="rounded-xl border border-slate-700 px-4 py-2 text-xs text-slate-300 hover:border-slate-500">
                Previous Topic
              </button>
            ) : <span />}
            {activeIndex < SYSTEM_DESIGN_TOPICS.length - 1 ? (
              <button type="button" onClick={() => openTopic(SYSTEM_DESIGN_TOPICS[activeIndex + 1].id)} className="inline-flex items-center gap-1 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20">
                Next Topic <ChevronRight className="h-3.5 w-3.5" />
              </button>
            ) : <span />}
          </div>
        </article>
      ) : (
        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-white">System Design Curriculum</h2>
              <p className="mt-1 text-xs text-slate-400">Choose a topic to open its dedicated video and subtopic view.</p>
            </div>
            <span className="font-mono text-xs text-slate-500">{filteredTopics.length} of {SYSTEM_DESIGN_TOPICS.length} topics</span>
          </div>
          <div className="mb-6 relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={searchQuery}
              onChange={event => setSearchQuery(event.target.value)}
              placeholder="Search 26 topics (e.g. cache, sharding, Kafka, CAP)..."
              aria-label="Search system design curriculum"
              className="min-h-10 w-full rounded-md border border-slate-800 bg-slate-900/80 pl-9 pr-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
            />
          </div>
          <div className="divide-y divide-slate-800">
            {filteredTopics.map(topic => (
              <section key={topic.id} className="py-5 first:pt-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => openTopic(topic.id)}
                    className="group flex items-center gap-2 text-left text-sm font-semibold text-slate-100 hover:text-emerald-300"
                    aria-label={`Open ${topic.title} video and details`}
                  >
                    <span className="font-mono text-[10px] text-slate-500">#{String(topic.number).padStart(2, '0')}</span>
                    <span>{topic.title}</span>
                    <ChevronRight className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  </button>
                  {masteredLessons[topic.id] && (
                    <span className="rounded-md border border-emerald-500/30 bg-emerald-500/15 px-1.5 py-0.5 text-[9px] font-semibold text-emerald-300">
                      Mastered
                    </span>
                  )}
                </div>
                <ul className="mt-3 space-y-2 border-l border-slate-800 pl-4 sm:ml-5">
                  {topic.subtopics.map((subtopic, index) => (
                    <li key={subtopic.title} className="flex items-start gap-2 text-xs leading-5 text-slate-400">
                      <span className="w-4 shrink-0 font-mono text-[10px] text-slate-600">{index + 1}.</span>
                      <a
                        href={subtopic.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-start gap-1.5 hover:text-cyan-300"
                      >
                        {subtopic.title}
                        <ExternalLink className="mt-1 h-3 w-3 shrink-0 text-slate-600" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>
      )}
    </Page>
  );
};
