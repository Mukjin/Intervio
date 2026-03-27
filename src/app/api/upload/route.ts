import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import pdfParse from "pdf-parse";

import type { Resume } from "@/types";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  throw new Error("Supabase 환경변수(NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY)가 설정되지 않았습니다.");
}

// 서버 전용(Service role) 클라이언트
const supabaseAdmin = createClient(url, serviceKey);

const RESUME_BUCKET = "resumes";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const userId = formData.get("userId") as string | null;

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "file 필드에 PDF 파일이 필요합니다." }, { status: 400 });
    }

    if (!userId) {
      return NextResponse.json({ error: "userId가 필요합니다." }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // 1) PDF 텍스트 추출
    const parsed = await pdfParse(buffer);
    const extractedText = parsed.text ?? "";

    // 2) Storage 업로드
    const timestamp = Date.now();
    const path = `${userId}/${timestamp}-${file.name}`;

    const uploadRes = await supabaseAdmin.storage
      .from(RESUME_BUCKET)
      .upload(path, buffer, {
        contentType: file.type || "application/pdf",
        upsert: false,
      });

    if (uploadRes.error) {
      console.error(uploadRes.error);
      return NextResponse.json({ error: "파일 업로드에 실패했습니다." }, { status: 500 });
    }

    const publicUrl = supabaseAdmin.storage.from(RESUME_BUCKET).getPublicUrl(path).data.publicUrl;

    // 3) resumes 테이블에 저장
    const insertRes = await supabaseAdmin
      .from("resumes")
      .insert({
        user_id: userId,
        file_name: file.name,
        storage_url: publicUrl,
        extracted_text: extractedText,
      })
      .select()
      .single();

    if (insertRes.error || !insertRes.data) {
      console.error(insertRes.error);
      return NextResponse.json({ error: "이력서 메타데이터 저장에 실패했습니다." }, { status: 500 });
    }

    const resume: Resume = {
      id: insertRes.data.id,
      userId: insertRes.data.user_id,
      fileName: insertRes.data.file_name,
      storageUrl: insertRes.data.storage_url,
      extractedText: insertRes.data.extracted_text,
      createdAt: insertRes.data.created_at,
    };

    return NextResponse.json({ resume }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "업로드 처리 중 오류가 발생했습니다." }, { status: 500 });
  }
}

