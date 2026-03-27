"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";

import { AnswerInput } from "@/components/AnswerInput";
import { FeedbackPanel } from "@/components/FeedbackPanel";
import { LinkButton } from "@/components/LinkButton";
import { ProgressBar } from "@/components/ProgressBar";
import { QuestionCard } from "@/components/QuestionCard";
import { Button } from "@/components/ui/button";

type MockQuestion = {
  id: string;
  type: "technical" | "behavioral" | "situational";
  category: string;
  difficulty: "easy" | "medium" | "hard";
  question: string;
  intent: string;
  keyPoints: string[];
};

const MOCK_QUESTIONS: MockQuestion[] = [
  {
    id: "1",
    type: "technical",
    category: "React",
    difficulty: "medium",
    question: "React에서 상태(State)와 Props의 차이를 설명해보세요.",
    intent: "컴포넌트 설계 이해도와 데이터 흐름 개념을 확인합니다.",
    keyPoints: ["Props는 부모→자식으로 전달", "State는 컴포넌트 내부에서 관리", "단방향 데이터 흐름"],
  },
  {
    id: "2",
    type: "behavioral",
    category: "협업경험",
    difficulty: "medium",
    question: "협업 중 의견 충돌이 있었던 상황을 어떻게 해결했나요?",
    intent: "커뮤니케이션 방식과 갈등 해결 역량을 평가합니다.",
    keyPoints: ["상대 관점 경청", "근거 기반 의사결정", "합의/회고를 통한 재발 방지"],
  },
];

export default function SessionPage() {
  const params = useParams<{ id: string }>();
  const sessionId = params?.id ?? "unknown";
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [feedbackText, setFeedbackText] = useState<string | null>(null);

  const total = MOCK_QUESTIONS.length;
  const current = MOCK_QUESTIONS[index];

  const canSubmit = useMemo(() => answer.trim().length >= 30 && !isGenerating, [answer, isGenerating]);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-4xl flex-col px-6 py-8">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="text-sm text-muted-foreground">면접 진행</div>
          <div className="text-lg font-semibold tracking-tight">세션 #{current.id}</div>
        </div>
        <div className="flex items-center gap-2">
          <LinkButton href="/dashboard" variant="secondary">
            나가기
          </LinkButton>
          <LinkButton href={`/session/${sessionId}/result`} variant="outline">
            결과
          </LinkButton>
        </div>
      </div>

      <div className="mt-6">
        <ProgressBar current={index + 1} total={total} />
      </div>

      <div className="mt-6 space-y-4">
        <QuestionCard
          category={current.category}
          difficulty={current.difficulty}
          type={current.type}
          question={current.question}
          intent={current.intent}
          keyPoints={current.keyPoints}
        />

        <AnswerInput value={answer} onChange={setAnswer} />

        <div className="flex items-center justify-between gap-3">
          <div className="text-xs text-muted-foreground">
            답변은 최소 100자를 권장합니다. (현재 UI 단계: 30자 이상이면 제출 가능)
          </div>
          <Button
            disabled={!canSubmit}
            onClick={() => {
              setIsGenerating(true);
              setFeedbackText(null);
              const target =
                "피드백 생성(스트리밍) 자리입니다. 다음 단계에서 Gemini generateContentStream으로 JSON을 받아 점수/STAR/개선답변 UI에 매핑합니다.";

              let i = 0;
              const timer = window.setInterval(() => {
                i += 2;
                setFeedbackText(target.slice(0, i));
                if (i >= target.length) {
                  window.clearInterval(timer);
                  setIsGenerating(false);
                }
              }, 20);
            }}
          >
            {isGenerating ? "피드백 생성 중..." : "답변 제출"}
          </Button>
        </div>

        <FeedbackPanel streamingText={feedbackText} />

        <div className="flex justify-end">
          <Button
            variant="secondary"
            disabled={index >= total - 1}
            onClick={() => {
              setAnswer("");
              setFeedbackText(null);
              setIndex((v) => Math.min(total - 1, v + 1));
            }}
          >
            다음 질문으로
          </Button>
        </div>
      </div>
    </div>
  );
}

