/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  category: string;
  filterKey: 'graph' | 'agentic' | 'federated' | 'analytics';
  year: string;
  technologies: string[];
  description: string;
  architectureSummary: string;
  githubUrl: string;
  liveUrl?: string;
  imageUrl: string;
  imageAlt: string;
  metrics: ProjectMetric[];
  extendedDetails: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  projectTag?: string;
  highlights: string[];
}

export interface EducationItem {
  title: string;
  institution: string;
  status: string;
  description: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: 'certification' | 'hackathon' | 'achievement';
  credentialUrl?: string;
  skillsVerified: string[];
}

export interface HackathonItem {
  name: string;
  organizer: string;
  year: string;
}
