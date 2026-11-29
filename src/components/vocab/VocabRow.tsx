"use client";

// 단어장 한 줄: 탭하면 펼쳐져서 예문·연어·팁을 보여주고, 가리기 모드에서는 탭해야 정답이 보인다.
import { useState } from "react";
import Link from "next/link";
import { SpeakButton } from "@/components/card/SpeakButton";
import type { StudyItem } from "@/lib/cards";
import type { Sentence, Term } from "@/lib/schema";
import { cn } from "@/lib/utils";
import type { HideMode, LearnStatus } from "@/lib/vocab";

interface VocabRowProps {
  item: StudyItem;
  status: LearnStatus;
  mistake: boolean;
  hideMode: HideMode;
}

const STATUS_DOT: Record<LearnStatus, string> = {
  new: "bg-muted-foreground/30",
  learning: "bg-blue-500",
  mastered: "bg-emerald-500",
};
const HIDDEN = "select-none blur-[6px]";

/** 용어 펼침 내용 */
function TermExtra({ term }: { term: Term }) {
  return (
    <>
      <div className="flex items-start gap-1">
        <p className="flex-1 font-medium">{term.example.en}</p>
        <SpeakButton text={term.example.en} label="예문 발음 듣기" className="-mt-2" />
      </div>
      <p className="text-muted-foreground">→ {term.example.ko}</p>
      {term.collocations.length > 0 && <p>🔗 {term.collocations.join(" · ")}</p>}
      {term.mnemonic && <p>💡 {term.mnemonic}</p>}
      {term.pitfall && <p>⚠️ {term.pitfall}</p>}
      {term.localTip && <p>🇩🇪 {term.localTip}</p>}
    </>
  );
}

/** 문장 펼침 내용 */
function SentenceExtra({ sentence }: { sentence: Sentence }) {
  const alt = sentence.alternatives;
  return (
    <>
      {alt?.polite && <p>🔁 더 정중하게: {alt.polite}</p>}
      {alt?.simple && <p>🔁 더 간단하게: {alt.simple}</p>}
      {sentence.usageNote && <p>💡 {sentence.usageNote}</p>}
      {sentence.localTip && <p>🇩🇪 {sentence.localTip}</p>}
    </>
  );
}

/** 단어장 행 */
export function VocabRow({ item, status, mistake, hideMode }: VocabRowProps) {
  const [open, setOpen] = useState(false);
  const isTerm = item.kind === "term";
  const en = isTerm ? item.data.term : item.data.en;
  const ko = isTerm ? item.data.meaningKo : item.data.ko;
  return (
    <li>
      <div role="button" tabIndex={0} aria-expanded={open} onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setOpen((o) => !o)}
        className="flex items-start gap-3 px-1 py-2.5 active:bg-muted">
        <span className={cn("mt-2 size-2.5 shrink-0 rounded-full", STATUS_DOT[status], mistake && "ring-2 ring-rose-400")} aria-hidden />
        <div className="min-w-0 flex-1">
          <p className={cn(isTerm ? "font-semibold" : "font-medium leading-snug", hideMode === "en" && !open && HIDDEN)}>
            {en} {isTerm && <span className="ml-1 text-xs font-normal text-muted-foreground">{item.data.stressHint}</span>}
          </p>
          <p className={cn("text-sm text-muted-foreground", hideMode === "ko" && !open && HIDDEN)}>{ko}</p>
        </div>
        <SpeakButton text={en} className="-my-1" />
      </div>
      {open && (
        <div className="mb-2 ml-6 space-y-1 rounded-xl bg-muted/60 p-3 text-sm leading-relaxed">
          {isTerm ? <TermExtra term={item.data} /> : <SentenceExtra sentence={item.data} />}
          <Link href={`/card/?id=${item.data.id}`} className="inline-block pt-1 text-xs font-medium text-primary">
            카드 상세 보기 →
          </Link>
        </div>
      )}
    </li>
  );
}
