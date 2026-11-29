"use client";

// 전체 / 점검 / 출장 트랙 필터 (학습·테스트·단어장 공통)
import type { TrackFilter } from "@/lib/srs";
import { useProgressStore } from "@/store/useProgressStore";
import { Segmented } from "./Segmented";

const OPTIONS: { value: TrackFilter; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "audit", label: "점검" },
  { value: "travel", label: "출장" },
];

/** 트랙 선택 세그먼트 버튼 */
export function TrackFilterTabs() {
  const filter = useProgressStore((s) => s.trackFilter);
  const setFilter = useProgressStore((s) => s.setTrackFilter);
  return <Segmented ariaLabel="학습 트랙" value={filter} options={OPTIONS} onChange={setFilter} />;
}
