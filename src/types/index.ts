export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  fullDescription?: string;
  category: 'Full Stack' | 'Frontend' | 'Backend' | 'DevOps / Tools';
  thumbnail: string;
  techStack: string[];
  features: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  architectureHighlights?: string[];
  metrics?: string;
}

export interface SkillItem {
  name: string;
  iconName: string;
  level: number;
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools' | 'Core CS';
  proficiencyText: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Leadership' | 'Academics';
  description: string[];
  techStack: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  count: number;
  suffix: string;
  description: string;
  iconName: string;
}

export interface GitHubStatsData {
  user: {
    name: string;
    login: string;
    avatar_url: string;
    bio: string;
    public_repos: number;
    followers: number;
    following: number;
    html_url: string;
  };
  repos: Array<{
    id: number;
    name: string;
    description: string;
    html_url: string;
    stargazers_count: number;
    forks_count: number;
    language: string;
  }>;
  totalContributions: number;
  commitStreak: number;
  topLanguages: Array<{ name: string; percentage: number; color: string }>;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  summary: string;
  publishedDate: string;
  readTime: string;
  tags: string[];
  content: string;
}
