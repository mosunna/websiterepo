import type { SkillGroup as SkillGroupType } from "@/types";

/**
 * One titled group of skills. The page renders these side by side and
 * lets them wrap, so adding a third or fourth group needs no layout change.
 */
export function SkillGroup({ group }: { group: SkillGroupType }) {
  return (
    <div>
      <h2 className="mb-6 border-b border-line pb-3 font-mono text-[11px] font-medium tracking-[0.16em] text-accent uppercase">
        {group.title}
      </h2>

      <ul className="flex list-none flex-wrap gap-x-3 gap-y-2 p-0">
        {group.items.map((item) => (
          <li
            key={item}
            className="rounded-md border border-line bg-card px-4 py-2 font-mono text-[12.5px] transition-colors hover:border-accent hover:text-accent"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
