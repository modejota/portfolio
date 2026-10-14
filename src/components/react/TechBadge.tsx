import type { Lang } from '#/i18n/config';
import { getTech, type TechKey } from '#/data/tech';

interface Props {
  tech: TechKey;
  lang: Lang;
  size?: 'sm' | 'md';
  inverted?: boolean;
}

export default function TechBadge({ tech, lang, size = 'md', inverted = false }: Props) {
  const t = getTech(tech, lang);
  const { Icon } = t;
  const small = size === 'sm';

  const badge = [
    'inline-flex items-center rounded-full border font-medium whitespace-nowrap',
    small ? 'gap-2 py-0.75 pr-2.75 pl-0.75 text-[13px]' : 'gap-2.5 py-1.25 pr-3.25 pl-1.25 text-[14px]',
    inverted ? 'border-ai-fg/22 bg-ai-fg/6 text-ai-fg' : 'border-line bg-surface',
  ].join(' ');

  const logo = [
    'inline-flex flex-none items-center justify-center rounded-full',
    small ? 'size-6 [&_svg]:size-3.25' : 'size-7 [&_svg]:size-3.75',
  ].join(' ');

  return (
    <span className={badge} title={t.label}>
      <span
        className={logo}
        style={{ color: inverted ? '#FFFFFF' : t.color, backgroundColor: inverted ? 'rgba(255,255,255,.12)' : t.tint }}
        aria-hidden="true"
      >
        <Icon focusable="false" />
      </span>
      <span>{t.label}</span>
    </span>
  );
}
