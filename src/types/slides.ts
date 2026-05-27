export type SlideTemplate =
  | "cover"
  | "agenda"
  | "section-divider"
  | "section-content"
  | "content-three-up"
  | "pillars"
  | "big-stat"
  | "stats-yoy"
  | "quote"
  | "closing-cta";

export interface SlideBase {
  id: string;
  template: SlideTemplate;
  pageNumber: number;
  footer?: string;
}

export interface CoverSlide extends SlideBase {
  template: "cover";
  subtitle?: string;
  title: string;
  date?: string;
  confidential?: string;
}

export interface AgendaSlide extends SlideBase {
  template: "agenda";
  title: string;
  items: Array<{ number: string; title: string; time?: string }>;
  presenter?: string;
}

export interface SectionDividerSlide extends SlideBase {
  template: "section-divider";
  sectionNum?: string;
  eyebrow?: string;
  line1: string;
  line2?: string;
}

export interface SectionContentSlide extends SlideBase {
  template: "section-content";
  eyebrow?: string;
  title: string;
  subtitle?: string;
  body: string;
  statLabel?: string;
  statFig?: string;
  statDesc?: string;
}

export interface ContentThreeUpSlide extends SlideBase {
  template: "content-three-up";
  eyebrow?: string;
  title: string;
  subtitle?: string;
  items: Array<{ num: string; title: string; body: string }>;
}

export interface PillarsSlide extends SlideBase {
  template: "pillars";
  eyebrow?: string;
  title: string;
  pillars: Array<{ title: string; body: string }>;
}

export interface BigStatSlide extends SlideBase {
  template: "big-stat";
  eyebrow?: string;
  figurePrefix?: string;
  figure: string;
  figureSuffix?: string;
  title: string;
  body: string;
  chip?: string;
}

export interface StatsYoYSlide extends SlideBase {
  template: "stats-yoy";
  eyebrow?: string;
  title: string;
  stats: Array<{ figure: string; label: string; yoy?: string; trend?: "up" | "down" }>;
}

export interface QuoteSlide extends SlideBase {
  template: "quote";
  quote: string;
  attribution: string;
  company?: string;
}

export interface ClosingCTASlide extends SlideBase {
  template: "closing-cta";
  eyebrow?: string;
  title: string;
  titleEm?: string;
  subtitle?: string;
  link?: string;
}

export type Slide =
  | CoverSlide
  | AgendaSlide
  | SectionDividerSlide
  | SectionContentSlide
  | ContentThreeUpSlide
  | PillarsSlide
  | BigStatSlide
  | StatsYoYSlide
  | QuoteSlide
  | ClosingCTASlide;

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}
