"use client";

// 단어장 도구 모음: 검색, 카테고리 칩, 상태 필터, 가리기 모드
import { Search } from "lucide-react";
import { Segmented } from "@/components/app/Segmented";
import { Input } from "@/components/ui/input";
import type { VocabState } from "@/hooks/useVocabFilter";
import { type HideMode, STATUS_FILTER_LABELS, type StatusFilter } from "@/lib/vocab";
import { CategoryChips } from "./CategoryChips";

const STATUS_OPTIONS: StatusFilter[] = ["all", "new", "learning", "mastered", "mistake"];
const HIDE_OPTIONS: { value: HideMode; label: string }[] = [
  { value: "none", label: "모두" },
  { value: "ko", label: "뜻 가림" },
  { value: "en", label: "영어 가림" },
];

/** 도구 모음 */
export function VocabToolbar({ vocab }: { vocab: VocabState }) {
  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <Input type="search" value={vocab.query} onChange={(e) => vocab.setQuery(e.target.value)}
          placeholder="검색 (예: ASIL, 증거, look into)" className="h-11 pl-9 text-base" />
      </div>
      <CategoryChips groups={vocab.groups} value={vocab.group} onChange={vocab.setGroup} />
      {/* 상태 필터와 가리기 모드를 한 줄에 두어 목록이 화면 위쪽부터 보이게 한다 */}
      <div className="flex items-center gap-2">
        <select aria-label="학습 상태" value={vocab.status}
          onChange={(e) => vocab.setStatus(STATUS_OPTIONS.find((s) => s === e.target.value) ?? "all")}
          className="h-[52px] w-[34%] min-w-0 rounded-xl border bg-background px-2 text-sm">
          {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{STATUS_FILTER_LABELS[s]}</option>)}
        </select>
        <div className="min-w-0 flex-1">
          <Segmented ariaLabel="가리기 모드" value={vocab.hideMode} options={HIDE_OPTIONS} onChange={vocab.setHideMode} />
        </div>
      </div>
    </div>
  );
}
