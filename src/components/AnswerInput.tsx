"use client";

import { useMemo } from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export function AnswerInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const count = value.length;
  const hint = useMemo(() => {
    if (count >= 200) return "좋아요. 이제 핵심 포인트를 더 명확히 정리해보세요.";
    if (count >= 100) return "권장 길이를 충족했어요. STAR 구조를 점검해보세요.";
    if (count >= 30) return "초안이 생겼어요. 예시/수치/결과를 추가해보세요.";
    return "최소 100자를 권장해요.";
  }, [count]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>답변</CardTitle>
        <CardDescription>텍스트로 입력하거나 다음 단계에서 음성 STT로 입력합니다.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="답변을 입력하세요. (상황-과제-행동-결과 순서로 정리하면 좋아요)"
          className="min-h-40 resize-y"
        />
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{hint}</span>
          <span>{count.toLocaleString()}자</span>
        </div>
      </CardContent>
    </Card>
  );
}

