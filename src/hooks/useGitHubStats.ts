import { useState, useEffect } from 'react';
import type { GitHubStatsData } from '../types';
import { FALLBACK_GITHUB_DATA } from '../data/githubMock';

export function useGitHubStats(username: string = 'gagan-m13') {
  const [data, setData] = useState<GitHubStatsData>(FALLBACK_GITHUB_DATA);
  const [loading, setLoading] = useState<boolean>(true);
  const [isFallback, setIsFallback] = useState<boolean>(false);

  useEffect(() => {
    async function fetchGitHubData() {
      try {
        setLoading(true);
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`)
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub API rate limited or user not found');
        }

        const userJson = await userRes.ok ? await userRes.json() : FALLBACK_GITHUB_DATA.user;
        const reposJson = await reposRes.ok ? await reposRes.json() : FALLBACK_GITHUB_DATA.repos;

        setData({
          user: {
            name: userJson.name || username,
            login: userJson.login || username,
            avatar_url: userJson.avatar_url || FALLBACK_GITHUB_DATA.user.avatar_url,
            bio: userJson.bio || FALLBACK_GITHUB_DATA.user.bio,
            public_repos: userJson.public_repos ?? FALLBACK_GITHUB_DATA.user.public_repos,
            followers: userJson.followers ?? FALLBACK_GITHUB_DATA.user.followers,
            following: userJson.following ?? FALLBACK_GITHUB_DATA.user.following,
            html_url: userJson.html_url || `https://github.com/${username}`
          },
          repos: Array.isArray(reposJson) && reposJson.length > 0 ? reposJson.map((r: any) => ({
            id: r.id,
            name: r.name,
            description: r.description || 'Open source project repository',
            html_url: r.html_url,
            stargazers_count: r.stargazers_count || 0,
            forks_count: r.forks_count || 0,
            language: r.language || 'TypeScript'
          })) : FALLBACK_GITHUB_DATA.repos,
          totalContributions: FALLBACK_GITHUB_DATA.totalContributions,
          commitStreak: FALLBACK_GITHUB_DATA.commitStreak,
          topLanguages: FALLBACK_GITHUB_DATA.topLanguages
        });
        setIsFallback(false);
      } catch (err) {
        // Gracefully use fallbacks if rate limited
        setData(FALLBACK_GITHUB_DATA);
        setIsFallback(true);
      } finally {
        setLoading(false);
      }
    }

    fetchGitHubData();
  }, [username]);

  return { data, loading, isFallback };
}
