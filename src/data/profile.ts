import profileData from '../../data/profile.json';

export const profile = {
  email: profileData.email,
  emailLabel: profileData.email,
  linkedin: { url: profileData.linkedin.url, handle: profileData.linkedin.handle },
  github: { url: profileData.github.url, handle: profileData.github.handle },
};

export const channels = [
  { kind: 'email', label: 'Email', handle: profile.emailLabel, href: `mailto:${profile.email}`, external: false },
  { kind: 'linkedin', label: 'LinkedIn', handle: profile.linkedin.handle, href: profile.linkedin.url, external: true },
  { kind: 'github', label: 'GitHub', handle: profile.github.handle, href: profile.github.url, external: true },
] as const;
