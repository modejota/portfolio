export const profile = {
  email: 'dev@modejota.com',
  emailLabel: 'dev@modejota.com',
  linkedin: { url: 'https://www.linkedin.com/in/modejota/', handle: 'in/modejota' },
  github: { url: 'https://github.com/modejota', handle: '@modejota' },
};

export const channels = [
  { kind: 'email', label: 'Email', handle: profile.emailLabel, href: `mailto:${profile.email}`, external: false },
  { kind: 'linkedin', label: 'LinkedIn', handle: profile.linkedin.handle, href: profile.linkedin.url, external: true },
  { kind: 'github', label: 'GitHub', handle: profile.github.handle, href: profile.github.url, external: true },
] as const;
