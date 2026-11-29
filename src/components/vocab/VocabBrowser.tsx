"use client";

// 단어장 본문: 트랙·종류 선택 → 도구 모음 → 플래시카드 학습 버튼 → 목록
import { Layers } from "lucide-react";
import { Segmented } from "@/components/app/Segmented";
import { TrackFilterTabs } from "@/components/app/TrackFilterTabs";
import { ConfusableList } from "@/components/browse/ConfusableList";
import { allConfusables } from "@/content";
import type { VocabState, VocabTab } from "@/hooks/useVocabFilter";
import { VocabList } from "./VocabList";
import { VocabToolbar } from "./VocabToolbar";

const TAB_OPTIONS: { value: VocabTab; label: string }[] = [
  { value: "term", label: "용어·숙어" },
  { value: "sentence", label: "문장" },
  { value: "confusable", label: "헷갈리는 쌍" },
];

const LEGEND = [
  { label: "미학습", dot: "bg-muted-foreground/30" },
  { label: "학습 중", dot: "bg-blue-500" },
  { label: "숙지", dot: "bg-emerald-500" },
  { label: "오답", dot: "bg-muted-foreground/30 ring-2 ring-rose-400" },
];

/** 진도 점 범례 (한 줄) */
function StatusLegend() {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
      <span>탭하면 예문</span>
      {LEGEND.map(({ label, dot }) => (
        <span key={label} className="inline-flex items-center gap-1">
          <span className={`size-2 rounded-full ${dot}`} aria-hidden /> {label}
        </span>
      ))}
    </p>
  );
}

interface VocabBrowserProps {
  vocab: VocabState;
  sessionSize: number;
  justFinished: boolean;
  onStudy: () => void;
}

/** 단어장 화면 */
export function VocabBrowser({ vocab, sessionSize, justFinished, onStudy }: VocabBrowserProps) {
  return (
    <div className="space-y-3">
      <TrackFilterTabs />
      <Segmented ariaLabel="종류" value={vocab.tab} options={TAB_OPTIONS} onChange={vocab.setTab} />
      {vocab.tab === "confusable" ? (
        <ConfusableList items={allConfusables} />
      ) : (
        <>
          <VocabToolbar vocab={vocab} />
          {justFinished && (
            <p className="rounded-xl bg-emerald-50 p-3 text-center text-sm font-medium text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200">
              플래시카드 학습을 마쳤습니다.
            </p>
          )}
          <div className="flex items-center gap-3">
            <span className="shrink-0 text-sm font-semibold tabular-nums">{vocab.items.length}개</span>
            <button type="button" onClick={onStudy} disabled={sessionSize === 0}
              className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border-2 border-primary text-sm font-semibold text-primary disabled:opacity-40">
              <Layers className="size-4" aria-hidden /> 플래시카드로 학습 ({sessionSize}장)
            </button>
          </div>
          <StatusLegend />
          <VocabList items={vocab.items} progress={vocab.progress} hideMode={vocab.hideMode} />
        </>
      )}
    </div>
  );
}
