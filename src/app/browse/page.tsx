"use client";

// 단어장: 용어·숙어·문장을 쭉 훑어보고, 가리기로 셀프 테스트하고, 원하는 목록만 플래시카드로 학습
import { ChevronLeft } from "lucide-react";
import { PageHeader } from "@/components/app/PageHeader";
import { StudyingView } from "@/components/study/StudyingView";
import { VocabBrowser } from "@/components/vocab/VocabBrowser";
import { useHydrated } from "@/hooks/useHydrated";
import { useStudySession } from "@/hooks/useStudySession";
import { useVocabFilter } from "@/hooks/useVocabFilter";
import { makeRef, primaryDirection } from "@/lib/cards";

/** 단어장에서 한 번에 플래시카드로 학습할 최대 장수 */
const VOCAB_SESSION_SIZE = 30;

/** 단어장 화면 */
export default function VocabPage() {
  const hydrated = useHydrated();
  const vocab = useVocabFilter();
  const session = useStudySession();
  const studying = session.phase === "studying";
  const sessionCards = vocab.items.slice(0, VOCAB_SESSION_SIZE).map((i) => makeRef(i, primaryDirection(i)));
  const back = (
    <button type="button" onClick={session.stop} className="inline-flex min-h-11 items-center gap-1 text-sm text-muted-foreground">
      <ChevronLeft className="size-4" aria-hidden /> 단어장으로
    </button>
  );

  return (
    <>
      <PageHeader title={studying ? "단어장 학습" : "단어장"} subtitle={studying ? undefined : "훑어보기 · 가리기 테스트 · 골라서 학습"}
        action={studying ? back : undefined} />
      {!hydrated && <div className="h-64 animate-pulse rounded-2xl bg-muted" />}
      {hydrated && studying && <StudyingView session={session} />}
      {hydrated && !studying && (
        <VocabBrowser vocab={vocab} sessionSize={sessionCards.length} justFinished={session.phase === "done"}
          onStudy={() => session.startWith(sessionCards)} />
      )}
    </>
  );
}
