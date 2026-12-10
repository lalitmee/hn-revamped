export type FeedType =
  | 'top'
  | 'new'
  | 'best'
  | 'ask'
  | 'show'
  | 'jobs'
  | 'saved';

export type LayoutMode = 'split' | 'zen';
export type CardDensity = 'comfortable' | 'compact';

export type DetailTab = 'comments' | 'reader';

export type ThreadCollapseMode = 'expanded' | 'root-only' | 'collapse-all';

export type FontFamilyId =
  | 'sans'
  | 'inter'
  | 'dm-sans'
  | 'source-sans'
  | 'hyperlegible'
  | 'bookerly'
  | 'literata'
  | 'serif'
  | 'lora'
  | 'merriweather';

export type LineWidthOption = '55ch' | '65ch' | '75ch' | 'full';

export type ThemeMode = 'system' | 'light' | 'dark';

export type ThemeId =
  | 'warm-paper'
  | 'kindle-sepia'
  | 'kobo-matte'
  | 'crisp-day'
  | 'obsidian-slate'
  | 'catppuccin-mocha'
  | 'solarized-dark'
  | 'solarized-light'
  | 'nord-frost'
  | 'gruvbox-dark'
  | 'oled-midnight';

interface ThemeColors {
  bgCanvas: string;
  bgSurface1: string;
  bgSurface2: string;
  bgSurfaceActive: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  linkUnvisited: string;
  linkVisited: string;
  borderSubtle: string;
}

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  category: 'reader' | 'code';
  mode: 'light' | 'dark';
  inspiration: string;
  colors: ThemeColors;
}

type StoryBadgeType =
  | 'show'
  | 'ask'
  | 'launch'
  | 'pdf'
  | 'video'
  | 'github'
  | 'audio';

export interface StoryBadge {
  type: StoryBadgeType;
  label: string;
  icon: string;
}

export interface HNStory {
  id: number;
  title: string;
  cleanTitle: string;
  url?: string;
  domain?: string;
  text?: string;
  points: number;
  user: string;
  time: number;
  commentsCount: number;
  badges: StoryBadge[];
  type: 'story' | 'job' | 'ask' | 'poll';
}

export interface HNComment {
  id: number;
  user: string;
  time: number;
  text: string;
  points?: number | null;
  parentId?: number;
  children: HNComment[];
  totalDescendants: number;
  isDeadOrDeleted?: boolean;
}

export interface HNStoryWithComments extends HNStory {
  comments: HNComment[];
}

export interface ReaderArticle {
  url: string;
  title: string;
  byline?: string | null;
  siteName?: string | null;
  contentHtml: string;
  textContent: string;
  excerpt?: string | null;
  readingTimeMinutes: number;
  fallbackType?: 'youtube' | 'github' | 'pdf' | 'blocked';
  youtubeVideoId?: string;
  githubRepo?: { owner: string; repo: string };
}

export interface ReadHistoryEntry {
  storyId: number;
  lastVisitedAt: number;
  lastCommentCount: number;
}

export interface UserPreferences {
  themeId: ThemeId;
  themeMode?: ThemeMode;
  lightThemeId?: ThemeId;
  darkThemeId?: ThemeId;
  customAccent?: string | null;
  fontFamily: FontFamilyId;
  fontSize: number;
  lineHeight: number;
  lineWidth: LineWidthOption;
  layoutMode: LayoutMode;
  feedDensity?: CardDensity;
  discussionDensity?: CardDensity;
  /** Legacy shared density; migrated when loading stored preferences. */
  cardDensity?: CardDensity;
  defaultCollapseMode?: ThreadCollapseMode;
  hideReadStories: boolean;
  mutedKeywords: string[];
  mutedDomains: string[];
}
