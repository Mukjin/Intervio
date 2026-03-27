"use client";

import { useMemo, useState } from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Resume } from "@/types";

type SelectedResume = {
  fileName: string;
  size: number;
  file: File;
};

export function ResumeUploader() {
  const [selected, setSelected] = useState<SelectedResume | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploaded, setUploaded] = useState<Resume | null>(null);
  const [error, setError] = useState<string | null>(null);

  const prettySize = useMemo(() => {
    if (!selected) return null;
    const mb = selected.size / (1024 * 1024);
    if (mb >= 1) return `${mb.toFixed(2)} MB`;
    const kb = selected.size / 1024;
    return `${kb.toFixed(0)} KB`;
  }, [selected]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>이력서 업로드</CardTitle>
        <CardDescription>PDF를 업로드하거나 기존 이력서를 재사용합니다.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <label className="group flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/40 px-6 py-8 text-center transition hover:bg-card">
          <div className="text-sm font-medium">PDF 드래그 앤 드롭 또는 클릭하여 선택</div>
          <div className="mt-1 text-xs text-muted-foreground">
            (현재는 UI 골격 단계입니다. 다음 단계에서 Storage 업로드 + 텍스트 추출을 연결합니다.)
          </div>
          <input
            type="file"
            accept="application/pdf"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              setError(null);
              setUploaded(null);
              setSelected({ fileName: file.name, size: file.size, file });
            }}
          />
        </label>

        {selected ? (
          <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-card px-4 py-3">
            <div className="min-w-0">
              <div className="truncate text-sm font-medium">{selected.fileName}</div>
              <div className="text-xs text-muted-foreground">{prettySize}</div>
            </div>
            <button
              type="button"
              disabled={isUploading}
              onClick={async () => {
                if (!selected?.file) return;
                setIsUploading(true);
                setError(null);
                try {
                  const form = new FormData();
                  form.set("file", selected.file);
                  // TODO: Supabase Auth 연동 후 실제 user.id로 교체
                  form.set("userId", "demo-user");

                  const res = await fetch("/api/upload", {
                    method: "POST",
                    body: form,
                  });

                  if (!res.ok) {
                    const data = await res.json().catch(() => ({}));
                    throw new Error(data.error ?? "업로드에 실패했습니다.");
                  }

                  const data = (await res.json()) as { resume: Resume };
                  setUploaded(data.resume);
                } catch (e) {
                  setError(e instanceof Error ? e.message : "알 수 없는 오류가 발생했습니다.");
                } finally {
                  setIsUploading(false);
                }
              }}
              className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-primary px-3 text-xs font-medium text-primary-foreground shadow-sm transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isUploading ? "업로드 중..." : "업로드"}
            </button>
          </div>
        ) : (
          <Skeleton className="h-12 w-full" />
        )}

        {uploaded ? (
          <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-100">
            이력서가 업로드되었습니다. (id: {uploaded.id})
          </div>
        ) : null}

        {error ? (
          <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-100">
            {error}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

