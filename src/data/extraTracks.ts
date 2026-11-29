import videoData from './curriculumVideos.json';
import type { LanguageInfo, LanguageTrack, CourseModule, Exercise, LanguageId, Difficulty } from '../types';

type VideoTopic = { title: string; difficulty: string; youtubeUrl: string; description: string; notes: string };
type VideoModule = { title: string; level: string; description: string; youtubeUrl: string; topics: VideoTopic[] };
const DATA = videoData as unknown as Record<string, VideoModule[]>;

const SHEET_BY_TRACK: Record<string, string> = {
  python: 'Python',
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  java: 'Java',
  sql: 'SQL',
  springboot: 'SpringBoot',
  react: 'React',
  angular: 'Angular',
  github: 'GitHub',
  ai: 'AI Skills',
  aws: 'AWS',
};

const normLevel = (level: string): Difficulty =>
  level === 'Intermediate' ? 'Intermediate' : level === 'Advanced' ? 'Advanced' : 'Beginner';

const splitNotes = (value: string): string[] =>
  value ? value.split(/\s*\|\s*/).map(part => part.trim()).filter(Boolean) : [];

type NewLang = {
  id: LanguageId;
  sheet: string;
  name: string;
  shortName: string;
  color: string;
  description: string;
  popularFor: string;
};

const NEW_LANGS: NewLang[] = [
  { id: 'springboot', sheet: 'SpringBoot', name: 'Spring Boot', shortName: 'Spring', color: '#6DB33F', description: 'Build production-grade Java backends with Spring Boot.', popularFor: 'REST APIs, microservices, enterprise backends' },
  { id: 'react', sheet: 'React', name: 'React', shortName: 'React', color: '#61DAFB', description: 'Build interactive user interfaces with React.', popularFor: 'Single-page apps, component-driven UIs' },
  { id: 'angular', sheet: 'Angular', name: 'Angular', shortName: 'Angular', color: '#DD0031', description: 'Build robust web applications with Angular and TypeScript.', popularFor: 'Enterprise SPAs, large frontends' },
  { id: 'github', sheet: 'GitHub', name: 'GitHub', shortName: 'GitHub', color: '#8b949e', description: 'Version control and collaboration with Git and GitHub.', popularFor: 'Source control, code review, CI/CD' },
  { id: 'ai', sheet: 'AI Skills', name: 'AI Skills for Developers', shortName: 'AI', color: '#a855f7', description: 'Practical AI skills: prompting, LLM APIs, RAG and agents.', popularFor: 'AI-assisted coding, LLM-powered apps' },
  { id: 'aws', sheet: 'AWS', name: 'AWS', shortName: 'AWS', color: '#FF9900', description: 'Cloud computing with core AWS services.', popularFor: 'Cloud, serverless, infrastructure' },
];

// Existing tracks whose app data is thin (1 chapter) and should be replaced by
// the full curriculum from the Excel (SQL: 14 chapters, Java: 20 chapters).
const OVERRIDE_LANGS: NewLang[] = [
  { id: 'sql', sheet: 'SQL', name: 'SQL (Relational)', shortName: 'SQL', color: '#00758f', description: 'Query and design relational databases with SQL.', popularFor: 'Data querying, reporting, relational design' },
  { id: 'java', sheet: 'Java', name: 'Java', shortName: 'Java', color: '#f89820', description: 'Build robust applications with Java.', popularFor: 'Backend, Android, enterprise systems' },
];

const ALL_BUILD: NewLang[] = [...NEW_LANGS, ...OVERRIDE_LANGS];

export const EXTRA_LANGUAGES: LanguageInfo[] = NEW_LANGS.map(lang => ({
  id: lang.id,
  name: lang.name,
  shortName: lang.shortName,
  icon: 'Cloud',
  color: lang.color,
  accentColor: lang.color,
  description: lang.description,
  popularFor: lang.popularFor,
  totalExercises: 0,
}));

export const EXTRA_COURSES: Record<string, LanguageTrack> = {};

for (const lang of ALL_BUILD) {
  const modules: CourseModule[] = (DATA[lang.sheet] || []).map((mod, moduleIndex) => {
    const moduleId = `${lang.id}-mod-${moduleIndex + 1}`;
    const exercises: Exercise[] = mod.topics.map((topic, topicIndex) => ({
      id: `${moduleId}-ex-${topicIndex + 1}`,
      trackId: lang.id,
      moduleId,
      moduleTitle: mod.title,
      title: topic.title,
      difficulty: normLevel(topic.difficulty),
      xpReward: 0,
      description: topic.description,
      instructions: splitNotes(topic.notes),
      examples: [],
      starterCode: '',
      solutionCode: '',
      hints: [],
      testCases: [],
      youtubeUrl: topic.youtubeUrl || undefined,
    }));
    return {
      id: moduleId,
      trackId: lang.id,
      title: mod.title,
      description: mod.description,
      iconName: 'Code',
      level: normLevel(mod.level),
      lessonNotes: [],
      youtubeUrl: mod.youtubeUrl || undefined,
      exercises,
      topicTags: [],
    } as CourseModule;
  });

  EXTRA_COURSES[lang.id] = {
    id: lang.id,
    name: lang.name,
    tagline: lang.description,
    description: lang.description,
    icon: 'Cloud',
    badge: lang.shortName,
    color: lang.color,
    modules,
  };
}

/** Copy YouTube URLs from the curriculum data onto existing modules/exercises by title. */
export function attachVideoUrls(courses: Record<string, LanguageTrack>): void {
  for (const track of Object.values(courses)) {
    const sheet = SHEET_BY_TRACK[track.id];
    const videoModules = sheet ? DATA[sheet] : undefined;
    if (!videoModules) continue;
    for (const mod of track.modules) {
      const vm = videoModules.find(candidate => candidate.title === mod.title);
      if (vm?.youtubeUrl) mod.youtubeUrl = vm.youtubeUrl;
      for (const exercise of mod.exercises) {
        const vt = vm?.topics.find(topic => topic.title === exercise.title);
        if (vt?.youtubeUrl) exercise.youtubeUrl = vt.youtubeUrl;
      }
    }
  }
}