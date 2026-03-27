import Link from "next/link";

import { LinkButton } from "@/components/LinkButton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function HistoryPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-10">
      <div className="flex items-start justify-between gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">히스토리</h1>
          <p className="text-sm text-muted-foreground">세션 기록과 성장 추이를 확인합니다.</p>
        </div>
        <LinkButton href="/dashboard" variant="secondary">
          대시보드
        </LinkButton>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>세션 히스토리</CardTitle>
            <CardDescription>날짜/직무/회사/평균 점수</CardDescription>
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
            <CardDescription>Recharts 라인 차트 자리</CardDescription>
          </CardHeader>
          <CardContent>
            <Skeleton className="h-48 w-full" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

