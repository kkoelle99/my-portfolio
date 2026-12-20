export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  status: string;
  technologies: string[];
  highlights: string[];
  featured?: boolean;
  internalPath?: string;
  repositoryUrl?: string;
  liveUrl?: string;
}