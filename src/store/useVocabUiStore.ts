// 단어장 화면 상태 (저장하지 않는 메모리 저장소)
// 카드 상세에 다녀와도 검색어·카테고리·가리기 모드가 유지되도록 컴포넌트 밖에 둔다.
import { create } from "zustand";
import { ALL_GROUPS, type HideMode, type StatusFilter } from "@/lib/vocab";

export type VocabTab = "term" | "sentence" | "confusable";

interface VocabUiState {
  tab: VocabTab;
  query: string;
  group: string;
  status: StatusFilter;
  hideMode: HideMode;
  setTab: (tab: VocabTab) => void;
  setQuery: (query: string) => void;
  setGroup: (group: string) => void;
  setStatus: (status: StatusFilter) => void;
  setHideMode: (hideMode: HideMode) => void;
}

export const useVocabUiStore = create<VocabUiState>()((set) => ({
  tab: "term",
  query: "",
  group: ALL_GROUPS,
  status: "all",
  hideMode: "none",
  // 종류를 바꾸면 카테고리 선택은 초기화
  setTab: (tab) => set({ tab, group: ALL_GROUPS }),
  setQuery: (query) => set({ query }),
  setGroup: (group) => set({ group }),
  setStatus: (status) => set({ status }),
  setHideMode: (hideMode) => set({ hideMode }),
}));
