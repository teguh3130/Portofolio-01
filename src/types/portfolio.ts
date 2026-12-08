export type NavSectionId = 'home' | 'about' | 'portfolio' | 'skills' | 'contact';

export type ProjectCategory =
  | 'All'
  | 'Web Development'
  | 'Mobile Development'
  | 'IoT'
  | 'Game Development';

export type ProjectStatus = 'Active Development' | 'Completed' | 'Experiment';

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  objective: string;
  features: string[];
  challengesAndSolutions: {
    challenge: string;
    solution: string;
  }[];
  technologies: string[];
  categories: Exclude<ProjectCategory, 'All'>[];
  status: ProjectStatus;
  thumbnail: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface SkillItem {
  name: string;
  iconKey: string;
  description: string;
}

export interface SkillGroup {
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools & Others';
  items: SkillItem[];
}

export interface StatItem {
  label: string;
  value: string | number;
  helper: string;
}

export interface EducationItem {
  institution: string;
  program: string;
  period: string;
  focus: string;
}

export interface SocialLink {
  name: 'Instagram' | 'GitHub' | 'TikTok' | 'Email';
  label: string;
  href?: string;
  handle?: string;
}

export interface MusicTrack {
  title: string;
  artist: string;
  albumCover: string;
  audioSrc?: string;
  durationSeconds: number;
}

export interface CertificateItem {
  id: string;
  fileUrl: string;
  verifyUrl?: string;
  credentialId?: string;
}
