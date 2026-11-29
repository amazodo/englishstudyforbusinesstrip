// 단어장 필터: 화면 상태(useVocabUiStore) + 진도로 보여줄 항목 계산
import { useMemo } from "react";
import { itemGroup } from "@/lib/cards";
import { filteredItems } from "@/lib/srs";
import { ALL_GROUPS, groupCounts, matchesQuery, matchesStatus } from "@/lib/vocab";
import { useProgressStore } from "@/store/useProgressStore";
import { useVocabUiStore } from "@/store/useVocabUiStore";

export type { VocabTab } from "@/store/useVocabUiStore";

/** 단어장 필터 훅 */
export function useVocabFilter() {
  const progress = useProgressStore((s) => s.progress);
  const track = useProgressStore((s) => s.trackFilter);
  const ui = useVocabUiStore();

  const base = useMemo(
    () => filteredItems(track, true).filter((i) => i.kind === ui.tab && matchesQuery(i, ui.query)),
    [track, ui.tab, ui.query],
  );
  const groups = useMemo(() => groupCounts(base), [base]);
  // 트랙·검색 변경으로 선택한 카테고리가 사라지면 전체로 본다
  const group = groups.some((g) => g.group === ui.group) ? ui.group : ALL_GROUPS;
  const items = useMemo(
    () => base.filter((i) => (group === ALL_GROUPS || itemGroup(i) === group) && matchesStatus(i, progress, ui.status)),
    [base, group, ui.status, progress],
  );

  return { ...ui, progress, groups, group, items };
}

export type VocabState = ReturnType<typeof useVocabFilter>;
