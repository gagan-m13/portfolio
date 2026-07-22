import type { GitHubStatsData } from '../types';

export const FALLBACK_GITHUB_DATA: GitHubStatsData = {
  user: {
    name: 'Gagan M',
    login: 'gagan-m13',
    avatar_url: '/profile.jpeg',
    bio: 'Full Stack Engineer | React & Node.js Enthusiast | Final Year CSE',
    public_repos: 24,
    followers: 85,
    following: 42,
    html_url: 'https://github.com/gagan-m13'
  },
  repos: [
    {
      id: 1,
      name: 'nexus-cloud-dashboard',
      description: 'Real-time Infrastructure Monitoring & Microservices Health Dashboard built with React 19 and Node.js.',
      html_url: 'https://github.com/gagan-dev/nexus-cloud-dashboard',
      stargazers_count: 142,
      forks_count: 28,
      language: 'TypeScript'
    },
    {
      id: 2,
      name: 'devflow-ai',
      description: 'AI Code Assistant for Pull Request Reviews & Automated Documentation Generator.',
      html_url: 'https://github.com/gagan-dev/devflow-ai',
      stargazers_count: 96,
      forks_count: 15,
      language: 'TypeScript'
    },
    {
      id: 3,
      name: 'hyperdrive-gateway',
      description: 'Scalable Microservices Gateway with IP Rate Limiting & Auth Service.',
      html_url: 'https://github.com/gagan-dev/hyperdrive-gateway',
      stargazers_count: 64,
      forks_count: 9,
      language: 'JavaScript'
    },
    {
      id: 4,
      name: 'react-glowing-ui',
      description: 'Collection of accessible, ultra-modern glassmorphic & animated UI components.',
      html_url: 'https://github.com/gagan-dev/react-glowing-ui',
      stargazers_count: 210,
      forks_count: 42,
      language: 'TypeScript'
    }
  ],
  totalContributions: 1248,
  commitStreak: 42,
  topLanguages: [
    { name: 'TypeScript', percentage: 48, color: '#3178C6' },
    { name: 'JavaScript', percentage: 32, color: '#F7DF1E' },
    { name: 'HTML/CSS', percentage: 12, color: '#E34F26' },
    { name: 'Other', percentage: 8, color: '#8B5CF6' }
  ]
};
