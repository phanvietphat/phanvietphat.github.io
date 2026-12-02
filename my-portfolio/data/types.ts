export type Locale = "vi" | "en";

export interface ContactLink {
  label: string;
  value: string;
  href: string;
  copyable?: boolean;
}

export interface ProfileInfo {
  name: string;
  role: string;
  bio: string;
  location: string;
  contacts: ContactLink[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface ProjectRepoLink {
  label: string;
  href: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  techStack?: string[];
  url?: string;
  repos?: ProjectRepoLink[];
  featured?: boolean;
  external?: boolean;
}