"use client";

// 카테고리 바로가기 칩 (가로 스크롤)
import { groupLabel } from "@/lib/labels";
import { cn } from "@/lib/utils";
import { ALL_GROUPS } from "@/lib/vocab";

interface CategoryChipsProps {
  groups: { group: string; count: number }[];
  value: string;
  onChange: (group: string) => void;
}

/** 칩 하나 */
function Chip({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active}
      className={cn("min-h-10 shrink-0 whitespace-nowrap rounded-full border px-3 text-sm",
        active ? "border-primary bg-primary text-primary-foreground" : "bg-background text-muted-foreground")}>
      {label}
    </button>
  );
}

/** 카테고리 칩 목록 */
export function CategoryChips({ groups, value, onChange }: CategoryChipsProps) {
  const total = groups.reduce((sum, g) => sum + g.count, 0);
  return (
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
      <Chip active={value === ALL_GROUPS} label={`전체 ${total}`} onClick={() => onChange(ALL_GROUPS)} />
      {groups.map(({ group, count }) => (
        <Chip key={group} active={value === group} label={`${groupLabel(group)} ${count}`} onClick={() => onChange(group)} />
      ))}
    </div>
  );
}
