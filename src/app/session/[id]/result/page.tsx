import Link from "next/link";

import { LinkButton } from "@/components/LinkButton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function SessionResultPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-10">
      <div className="flex items-start justify-between gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">세션 결과</h1>
          <p className="text-sm text-muted-foreground">
            다음 단계에서 질문별 점수/약점 패턴/종합 총평을 실제 데이터로 채웁니다.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <LinkButton href="/session/new" variant="secondary">
            새 세션
          </LinkButton>
          <LinkButton href="/dashboard" variant="outline">
            대시보드
          </LinkButton>
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>평균 점수</CardTitle>
            <CardDescription>설득력/구체성/간결성</CardDescription>
          </CardHeader>
          <CardContent>
            <Skeleton className="h-24 w-full" />
          </CardContent>
        </Card>
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>질문별 점수 비교</CardTitle>
            <CardDescription>바 차트 자리</CardDescription>
          </CardHeader>
          <CardContent>
            <Skeleton className="h-24 w-full" />
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>가장 잘한/아쉬운 질문</CardTitle>
            <CardDescription>TOP 1 / BOTTOM 1</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>반복 약점 패턴</CardTitle>
            <CardDescription>예: “결과 언급이 부족해요”</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-6 w-2/3" />
            <Skeleton className="h-6 w-1/2" />
          </CardContent>
        </Card>
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>AI 종합 총평</CardTitle>
          <CardDescription>세션 전체 데이터를 기반으로 생성된 코멘트</CardDescription>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-24 w-full" />
        </CardContent>
      </Card>
    </div>
  );
}

