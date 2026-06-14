export interface Highlight {
  text: string;
  color: string;
}

export interface BulletItem {
  text: string;
  highlights?: Highlight[];
}

export interface Experience {
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  title: string;
  achievements: BulletItem[];
  technologies: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  image?: string;
  technologies: string[];
  detailedDescription: string;
  features: BulletItem[];
  github?: string;
  liveUrl?: string;
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
  description: string;
}

export interface Achievement {
  title: string;
  issuer: string;
  date: string;
  description: string;
}

export interface CodingProfile {
  platform: string;
  handle: string;
  url: string;
  /** primary number to count up to */
  stat: number;
  /** label rendered after / under the number, e.g. "+ solved" */
  statLabel: string;
  /** secondary line, e.g. "Max rating 1933" */
  detail: string;
  /** tailwind text color for the accent, e.g. "text-amber-400" */
  accent: string;
  /** path to an svg icon in /public, optional */
  icon?: string;
}
