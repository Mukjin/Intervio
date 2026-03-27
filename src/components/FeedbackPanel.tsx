"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function FeedbackPanel({ streamingText }: { streamingText: string | null }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>AI 피드백</CardTitle>
        <CardDescription>다음 단계에서 Gemini 스트리밍(JSON)을 점수/STAR/개선답변 UI로 렌더링합니다.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="min-h-20 whitespace-pre-wrap rounded-lg border border-border bg-card/40 p-4 text-sm leading-6">
          {streamingText ? (
            <span>{streamingText}</span>
          ) : (
            <span className="text-muted-foreground">답변 제출 후 피드백이 여기에 실시간으로 표시됩니다.</span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

