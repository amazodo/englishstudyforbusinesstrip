"use client";

// 세그먼트 버튼 (한 줄에 2~4개 선택지)
import { cn } from "@/lib/utils";

interface SegmentedProps<T extends string> {
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  ariaLabel: string;
}

const GRID_COLS: Record<number, string> = { 2: "grid-cols-2", 3: "grid-cols-3", 4: "grid-cols-4" };

/** 한 줄 선택 버튼 그룹 */
export function Segmented<T extends string>({ value, options, onChange, ariaLabel }: SegmentedProps<T>) {
  return (
    <div role="radiogroup" aria-label={ariaLabel}
      className={cn("grid rounded-xl bg-muted p-1", GRID_COLS[options.length] ?? "grid-cols-3")}>
      {options.map((option) => (
        <button key={option.value} type="button" role="radio" aria-checked={value === option.value}
          onClick={() => onChange(option.value)}
          className={cn("min-h-11 whitespace-nowrap rounded-lg px-1 text-[13px] font-medium transition-colors sm:text-sm",
            value === option.value ? "bg-background shadow-sm" : "text-muted-foreground")}>
          {option.label}
        </button>
      ))}
    </div>
  );
}
