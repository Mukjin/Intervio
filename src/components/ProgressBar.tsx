"use client";

import { Progress } from "@/components/ui/progress";

export function ProgressBar({ current, total }: { current: number; total: number }) {
  const pct = total <= 0 ? 0 : Math.round((current / total) * 100);
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          {current}/{total}
        </span>
        <span>{pct}%</span>
      </div>
      <Progress value={pct} />
    </div>
  );
}

