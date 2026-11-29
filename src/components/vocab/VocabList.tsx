"use client";

// 단어장 목록 (카테고리/시나리오별 묶음, 머리글 고정)
import type { StudyItem } from "@/lib/cards";
import { groupLabel } from "@/lib/labels";
import type { ProgressMap } from "@/lib/srs";
import { type HideMode, groupItems, hasMistake, learnStatus } from "@/lib/vocab";
import { VocabRow } from "./VocabRow";

interface VocabListProps {
  items: StudyItem[];
  progress: ProgressMap;
  hideMode: HideMode;
}

/** 그룹별 단어 목록 */
export function VocabList({ items, progress, hideMode }: VocabListProps) {
  if (items.length === 0) {
    return <p className="py-10 text-center text-sm text-muted-foreground">조건에 맞는 항목이 없습니다.</p>;
  }
  return (
    <div className="space-y-4">
      {groupItems(items).map(([group, list]) => (
        <section key={group}>
          <h2 className="sticky top-0 z-10 bg-background/95 py-1.5 text-sm font-semibold text-muted-foreground backdrop-blur">
            {groupLabel(group)} ({list.length})
          </h2>
          <ul className="divide-y">
            {list.map((item) => (
              <VocabRow key={item.data.id} item={item} hideMode={hideMode}
                status={learnStatus(item, progress)} mistake={hasMistake(item, progress)} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
