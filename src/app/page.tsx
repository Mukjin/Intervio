import Link from "next/link";

import { LinkButton } from "@/components/LinkButton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="min-h-dvh">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">Intervio</div>
            <div className="flex gap-2">
              <LinkButton href="/dashboard" variant="secondary">
                대시보드
              </LinkButton>
              <LinkButton href="/session/new">새 세션 시작</LinkButton>
            </div>
          </div>

          <Separator />

          <div className="flex flex-col gap-3 pt-6">
            <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight">
              이력서 기반으로 질문을 만들고,
              <br />
              답변을 쌓을수록 더 똑똑해지는 면접 코치
            </h1>
            <p className="max-w-2xl text-pretty text-base leading-7 text-muted-foreground">
              PDF 이력서를 업로드하면 AI가 직무/회사 맞춤형 예상 질문을 생성하고, 답변에는
              STAR 구조 기반 피드백과 개선된 모범 답변을 제공합니다.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>맞춤 질문 생성</CardTitle>
              <CardDescription>이력서 + 직무 + 회사에 맞춘 현실 질문</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              기술/인성/혼합, 난이도, 질문 수를 설정해 세션을 시작합니다.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>구조적 피드백</CardTitle>
              <CardDescription>점수 + STAR 분석 + 개선 방향</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              설득력/구체성/간결성을 엄격하게 평가하고, 개선된 답변을 제공합니다.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>성장 추적</CardTitle>
              <CardDescription>히스토리로 약점 패턴을 발견</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              회차별 점수 변화와 반복되는 개선 키워드를 확인합니다.
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>로그인</CardTitle>
            <CardDescription>Supabase Auth 연동 전 임시 UI</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-muted-foreground">
              다음 단계에서 이메일/소셜 로그인과 세션 보호를 연결합니다.
            </div>
            <LinkButton href="/dashboard" variant="outline">
              로그인 없이 둘러보기
            </LinkButton>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
