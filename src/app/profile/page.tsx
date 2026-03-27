import Link from "next/link";

import { LinkButton } from "@/components/LinkButton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProfilePage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-10">
      <div className="flex items-start justify-between gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">프로필 / 설정</h1>
          <p className="text-sm text-muted-foreground">이력서 관리와 기본 설정을 제공합니다.</p>
        </div>
        <LinkButton href="/dashboard" variant="secondary">
          대시보드
        </LinkButton>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>내 이력서</CardTitle>
            <CardDescription>업로드한 이력서 목록/재사용</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>설정</CardTitle>
            <CardDescription>타이머, 기본 난이도 등</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

