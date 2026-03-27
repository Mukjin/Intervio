"use client";

import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type InterviewType = "technical" | "behavioral" | "mixed";
type Difficulty = "junior" | "mid" | "senior";
type QuestionCount = 5 | 10 | 15;

export function SessionSetup() {
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [interviewType, setInterviewType] = useState<InterviewType>("mixed");
  const [difficulty, setDifficulty] = useState<Difficulty>("junior");
  const [count, setCount] = useState<QuestionCount>(10);

  const canGenerate = useMemo(() => jobTitle.trim().length > 0, [jobTitle]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>세션 설정</CardTitle>
        <CardDescription>직무/회사/유형/난이도를 설정합니다.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid gap-4">
          <div className="space-y-2">
            <div className="text-sm font-medium">직무</div>
            <input
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="예: 프론트엔드 개발자"
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="text-sm font-medium">회사명</div>
              <Badge variant="secondary">선택</Badge>
            </div>
            <input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="예: 네이버 (미입력 시 일반적인 회사)"
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <div className="text-sm font-medium">면접 유형</div>
            <div className="flex flex-wrap gap-2">
              <ChoiceButton
                label="기술"
                active={interviewType === "technical"}
                onClick={() => setInterviewType("technical")}
              />
              <ChoiceButton
                label="인성"
                active={interviewType === "behavioral"}
                onClick={() => setInterviewType("behavioral")}
              />
              <ChoiceButton
                label="혼합"
                active={interviewType === "mixed"}
                onClick={() => setInterviewType("mixed")}
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium">난이도</div>
            <div className="flex flex-wrap gap-2">
              <ChoiceButton
                label="신입"
                active={difficulty === "junior"}
                onClick={() => setDifficulty("junior")}
              />
              <ChoiceButton
                label="경력 1~3"
                active={difficulty === "mid"}
                onClick={() => setDifficulty("mid")}
              />
              <ChoiceButton
                label="경력 3+"
                active={difficulty === "senior"}
                onClick={() => setDifficulty("senior")}
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-medium">질문 개수</div>
          <div className="flex flex-wrap gap-2">
            <ChoiceButton label="5" active={count === 5} onClick={() => setCount(5)} />
            <ChoiceButton label="10" active={count === 10} onClick={() => setCount(10)} />
            <ChoiceButton label="15" active={count === 15} onClick={() => setCount(15)} />
          </div>
        </div>

        <Button className="w-full" disabled={!canGenerate}>
          질문 생성 (다음 단계에서 연결)
        </Button>
      </CardContent>
    </Card>
  );
}

function ChoiceButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "h-9 rounded-md border px-3 text-sm transition",
        active
          ? "border-transparent bg-primary text-primary-foreground"
          : "border-input bg-background hover:bg-accent hover:text-accent-foreground",
      ].join(" ")}
    >
      {label}
    </button>
  );
}

