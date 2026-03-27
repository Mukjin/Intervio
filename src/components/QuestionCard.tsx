"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function QuestionCard({
  type,
  category,
  difficulty,
  question,
  intent,
  keyPoints,
}: {
  type: "technical" | "behavioral" | "situational";
  category: string;
  difficulty: "easy" | "medium" | "hard";
  question: string;
  intent: string;
  keyPoints: string[];
}) {
  const [showIntent, setShowIntent] = useState(false);

  return (
    <Card>
      <CardHeader className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{category}</Badge>
          <Badge variant="outline">{type}</Badge>
          <Badge variant="outline">{difficulty}</Badge>
        </div>
        <CardTitle className="text-balance text-2xl leading-snug">{question}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <button
          type="button"
          onClick={() => setShowIntent((v) => !v)}
          className="text-left text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          질문 의도 {showIntent ? "접기" : "보기"}
        </button>
        {showIntent ? (
          <div className="rounded-lg border border-border bg-card/50 p-4 text-sm leading-6">
            <div className="font-medium">의도</div>
            <div className="mt-1 text-muted-foreground">{intent}</div>
            <div className="mt-3 font-medium">핵심 포인트</div>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-muted-foreground">
              {keyPoints.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

