// 단어장 화면용 필터·분류
import { type StudyItem, cardKey, itemGroup, itemTexts, primaryDirection } from "./cards";
import { MAX_BOX } from "./constants";
import type { ProgressMap } from "./srs";

export type LearnStatus = "new" | "learning" | "mastered";
export type StatusFilter = "all" | LearnStatus | "mistake";
export type HideMode = "none" | "ko" | "en";

export const ALL_GROUPS = "all";

export const STATUS_FILTER_LABELS: Record<StatusFilter, string> = {
  all: "전체 상태",
  new: "미학습",
  learning: "학습 중",
  mastered: "숙지",
  mistake: "틀린 적 있음",
};

/** 학습 상태 (기본 방향 카드 기준) */
export function learnStatus(item: StudyItem, progress: ProgressMap): LearnStatus {
  const box = progress[cardKey(item.data.id, primaryDirection(item))]?.box;
  if (box === undefined) return "new";
  return box >= MAX_BOX ? "mastered" : "learning";
}

/** 영→한·한→영 중 한 번이라도 틀린 적이 있는지 */
export function hasMistake(item: StudyItem, progress: ProgressMap): boolean {
  return (["en2ko", "ko2en"] as const).some(
    (direction) => (progress[cardKey(item.data.id, direction)]?.wrongCount ?? 0) > 0,
  );
}

/** 상태 필터 일치 여부 */
export function matchesStatus(item: StudyItem, progress: ProgressMap, filter: StatusFilter): boolean {
  if (filter === "all") return true;
  if (filter === "mistake") return hasMistake(item, progress);
  return learnStatus(item, progress) === filter;
}

/** 영어·한국어·약어 통합 검색 */
export function matchesQuery(item: StudyItem, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const { en, ko } = itemTexts(item);
  const abbreviation = item.kind === "term" ? (item.data.abbreviation ?? "") : "";
  return [en, ko, abbreviation].some((text) => text.toLowerCase().includes(q));
}

/** 카테고리/시나리오별 개수 (콘텐츠 순서 유지) */
export function groupCounts(items: StudyItem[]): { group: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const item of items) {
    const group = itemGroup(item);
    counts.set(group, (counts.get(group) ?? 0) + 1);
  }
  return [...counts.entries()].map(([group, count]) => ({ group, count }));
}

/** 그룹 순서를 유지하며 묶기 */
export function groupItems(items: StudyItem[]): [string, StudyItem[]][] {
  const map = new Map<string, StudyItem[]>();
  for (const item of items) {
    const group = itemGroup(item);
    map.set(group, [...(map.get(group) ?? []), item]);
  }
  return [...map.entries()];
}
