import Link from "next/link";

import { LinkButton } from "@/components/LinkButton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-10">
      <div className="flex items-start justify-between gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">대시보드</h1>
          <p className="text-sm text-muted-foreground">세션 목록과 성장 지표를 한 번에 확인합니다.</p>
        </div>
        <LinkButton href="/session/new">새 면접 세션</LinkButton>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>이번 달 평균</CardTitle>
            <CardDescription>종합 점수</CardDescription>
          </CardHeader>
          <CardContent>
            <Skeleton className="h-8 w-24" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>STAR 충족률</CardTitle>
            <CardDescription>S/T/A/R 포함 비율</CardDescription>
          </CardHeader>
          <CardContent>
            <Skeleton className="h-8 w-32" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>반복 약점</CardTitle>
            <CardDescription>자주 등장한 개선 포인트</CardDescription>
          </CardHeader>
          <CardContent>
            <Skeleton className="h-8 w-40" />
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>최근 세션</CardTitle>
            <CardDescription>클릭하면 결과를 다시 볼 수 있어요.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>성장 추이</CardTitle>
            <CardDescription>회차별 평균 점수</CardDescription>
          </CardHeader>
          <CardContent>
            <Skeleton className="h-44 w-full" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

