import type { Lang } from '#/i18n/config';
import type { SkillGroup } from '#/data/types';
import TechBadge from '#/components/react/TechBadge';

interface Props {
  groups: SkillGroup[];
  lang: Lang;
}

export default function StackExplorer({ groups, lang }: Props) {
  return (
    <div>
      {groups.map((group) => (
        <div className="flex flex-wrap gap-x-7 gap-y-3 border-t border-line py-5.5 first:border-t-0 first:pt-0" key={group.id}>
          <h3 className="shrink-0 grow-0 basis-42.5 pt-2.75 font-mono text-[12px] font-medium tracking-[0.08em] text-muted uppercase max-[560px]:basis-full max-[560px]:pt-0">
            {group.name}
          </h3>
          <ul className="flex flex-[1_1_360px] flex-wrap gap-2" role="list">
            {group.items.map((tech) => (
              <li key={tech}>
                <TechBadge tech={tech} lang={lang} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
