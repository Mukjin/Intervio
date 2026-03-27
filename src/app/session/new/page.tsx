import Link from "next/link";

import { ResumeUploader } from "@/components/ResumeUploader";
import { SessionSetup } from "@/components/SessionSetup";
import { LinkButton } from "@/components/LinkButton";

export default function NewSessionPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-10">
      <div className="flex items-start justify-between gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">새 면접 세션</h1>
          <p className="text-sm text-muted-foreground">
            이력서를 업로드하고 세션 설정을 완료하면 AI가 예상 질문을 생성합니다.
          </p>
        </div>
        <LinkButton href="/dashboard" variant="secondary">
          대시보드로
        </LinkButton>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <ResumeUploader />
        <SessionSetup />
      </div>
    </div>
  );
}

