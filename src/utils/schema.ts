import { PERSONAL_INFO } from '../constants/portfolioData';

export const generatePersonSchema = () => {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PERSONAL_INFO.name,
    jobTitle: PERSONAL_INFO.role,
    description: PERSONAL_INFO.bioIntro,
    url: window.location.origin,
    sameAs: [
      PERSONAL_INFO.github,
      PERSONAL_INFO.linkedin,
      PERSONAL_INFO.twitter,
    ],
    knowsAbout: [
      'React',
      'Node.js',
      'JavaScript',
      'TypeScript',
      'Full Stack Web Development',
      'REST APIs',
      'MongoDB',
      'MySQL'
    ]
  });
};
