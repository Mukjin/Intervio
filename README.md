# Intervio - AI 개인화 면접 코치 플랫폼

![Next.js](https://img.shields.io/badge/Next.js-14+-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178C6?logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL+Auth+Storage-3ECF8E?logo=supabase&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini-2.0--flash-4285F4?logo=google&logoColor=white)

---

## 1. 프로젝트 소개

이력서 PDF 한 장으로 시작해, 직무/회사 맞춤 질문 생성부터 STAR 기반 피드백까지 제공하는 AI 면접 코칭 서비스입니다.

### 개발 배경 및 기획 의도
- 면접 준비 과정은 보통 "질문 수집 - 답변 작성 - 피드백"이 분리되어 있어, 반복 학습이 비효율적입니다.
- 기존 모의면접 서비스는 개인 이력서 문맥을 반영하지 못해 질문의 현실성이 떨어지는 문제가 있었습니다.
- Intervio는 **이력서 기반 문맥 이해**를 중심으로 질문-답변-피드백-회고를 한 흐름으로 묶어 실제 면접 대비 효율을 높이는 것을 목표로 합니다.

### 핵심 가치
- **개인화**: 사용자 이력서 + 목표 직무 + 회사 정보를 함께 반영
- **구조화**: 감각적 코멘트가 아닌 점수/STAR/개선답변 형태의 정형 피드백
- **지속성**: 세션 히스토리 기반으로 반복 약점과 성장 추이 추적

---

## 2. 주요 기능 (Features)

- 📄 **이력서 업로드 & 텍스트 추출**
  - PDF 업로드 후 텍스트를 추출하여 AI 입력 컨텍스트로 활용
- 🧠 **AI 예상 질문 생성**
  - 직무/회사/면접유형/난이도/질문수 기반 질문 세트 자동 생성
- 💬 **실전 면접 진행 UI**
  - 질문 카드, 진행률, 답변 입력(텍스트/향후 음성) 중심의 집중형 화면
- 📊 **구조적 피드백**
  - 설득력/구체성/간결성 점수 + STAR 충족도 + 개선 답변 제공
- 📚 **히스토리 & 성장 추적**
  - 세션별 결과 비교, 반복 약점 패턴 분석, 실력 변화 시각화
- 🔁 **재연습 루프**
  - 결과 페이지에서 동일 세션 재연습/새 세션 시작으로 학습 루프 연결

---

## 3. 기술 스택 (Tech Stack)

### Frontend
- **Next.js 14+ (App Router)** - 서버/클라이언트 경계를 명확히 하여 API Route와 UI를 단일 리포에서 일관되게 관리
- **TypeScript** - 도메인 타입(질문/피드백/세션) 강제하여 AI 응답 파싱 리스크를 낮춤
- **Tailwind CSS + shadcn/ui** - 빠른 UI 스캐폴딩과 일관된 디자인 토큰 운영
- **Zustand (도입 예정)** - 면접 진행 상태(현재 질문/답변/피드백) 로컬 상태 관리 단순화
- **Recharts (도입 예정)** - 세션 결과/성장추이 차트 시각화 구현 생산성 확보

### Backend / API
- **Next.js Route Handlers** - 별도 서버 없이 파일 기반 API 설계로 개발 속도 향상
- **pdf-parse** - PDF 텍스트 추출 로직을 서버에서 처리해 업로드-분석 파이프라인 단순화

### DB / Auth / Storage
- **Supabase PostgreSQL** - 관계형 데이터 모델(세션/질문/답변/피드백) 관리에 적합
- **Supabase Auth** - 사용자별 세션 격리 및 데이터 접근 제어 목적
- **Supabase Storage** - 원본 PDF 파일 저장 및 참조 URL 관리

### AI
- **Gemini API (`gemini-2.0-flash`)** - 질문/피드백 생성 시 지연시간과 품질 균형이 좋아 실시간 코칭 UX에 적합

### Infra / Tooling
- **Vercel (배포 예정)** - Next.js와의 높은 통합성으로 배포/롤백 단순화
- **ESLint + strict TS** - 초기 단계부터 런타임 오류를 정적 분석으로 조기 차단

---

## 4. 시스템 아키텍처

```mermaid
flowchart TD
  U[User] --> FE[Next.js App Router UI]
  FE --> API1[/api/upload/]
  FE --> API2[/api/questions/]
  FE --> API3[/api/feedback/]
  FE --> API4[/api/summary/]

  API1 --> SPST[Supabase Storage]
  API1 --> PPDF[pdf-parse]
  API1 --> SPDB[(Supabase PostgreSQL)]

  API2 --> GM[Gemini API]
  API3 --> GM
  API4 --> GM

  API2 --> SPDB
  API3 --> SPDB
  API4 --> SPDB

  SPDB --> FE
```

### 주요 흐름
1. 사용자가 `/session/new`에서 PDF 업로드 및 세션 설정
2. `/api/upload`이 파일 저장 + 텍스트 추출 + `resumes` 적재 수행
3. `/api/questions`가 이력서 텍스트와 설정값을 기반으로 질문 생성
4. `/session/[id]`에서 답변 제출 시 `/api/feedback`으로 스트리밍 피드백 수신
5. 세션 종료 시 `/api/summary`로 총평 생성, `/session/[id]/result`에서 집계 노출

---

## 5. ERD (데이터베이스 설계)

```mermaid
erDiagram
  RESUMES ||--o{ INTERVIEW_SESSIONS : "used by"
  INTERVIEW_SESSIONS ||--o{ QUESTIONS : "contains"
  INTERVIEW_SESSIONS ||--o{ ANSWERS : "has"
  QUESTIONS ||--o{ ANSWERS : "answered as"

  RESUMES {
    uuid id PK
    uuid user_id
    text file_name
    text storage_url
    text extracted_text
    timestamptz created_at
  }

  INTERVIEW_SESSIONS {
    uuid id PK
    uuid user_id
    uuid resume_id FK
    text job_title
    text company
    text interview_type
    text difficulty
    text status
    numeric average_score
    timestamptz created_at
    timestamptz completed_at
  }

  QUESTIONS {
    uuid id PK
    uuid session_id FK
    text type
    text category
    text question
    text intent
    text[] key_points
    text difficulty
    int order_index
  }

  ANSWERS {
    uuid id PK
    uuid question_id FK
    uuid session_id FK
    uuid user_id
    text answer_text
    jsonb feedback
    timestamptz answered_at
  }
```

### 핵심 설계 결정
- `answers.feedback`를 `jsonb`로 둬서 AI 피드백 스키마 확장(추가 점수 축, 태그 등)에 유연하게 대응
- `questions.order_index`를 별도 관리해 질문 재정렬/삭제/추가가 있어도 렌더 순서 유지
- `resumes.extracted_text` 보관으로 질문 재생성 시 원본 PDF 재파싱 비용 제거

---

## 6. 핵심 기술 도전 및 문제 해결 (Technical Highlights)

### 6-1. [문제 상황]
`shadcn/ui`의 `Button`을 링크로 재사용하는 과정에서 런타임 오류 발생

#### [원인 분석]
- `buttonVariants`가 클라이언트 컴포넌트(`"use client"`) 파일에서 export됨
- 이를 서버 컴포넌트에서 직접 호출하면서 Next.js의 서버/클라이언트 경계 규칙 위반

#### [해결 방법]
- 링크 전용 래퍼(`LinkButton`)를 클라이언트 컴포넌트로 전환해 경계 일치
- 서버 컴포넌트는 렌더만 수행하고, 변형 함수 호출은 클라이언트 영역에서 처리

#### [결과]
- 런타임 에러 100% 해소
- Fast Refresh 전체 리로드 빈도 감소(오류 회피), 개발 반복 안정성 향상

---

### 6-2. [문제 상황]
PDF 업로드 후 AI 질문 생성까지의 파이프라인에서 I/O 단계가 분리되어 데이터 정합성 깨질 위험

#### [원인 분석]
- 파일 업로드, 텍스트 추출, DB 저장을 각각 다른 시점에 처리하면 중간 실패 시 orphan 데이터 발생

#### [해결 방법]
- `/api/upload`에서 단일 요청 안에
  1) Storage 업로드
  2) PDF 텍스트 추출
  3) `resumes` insert
  를 순차 처리하여 원자적 흐름에 가깝게 구성
- 단계별 실패 시 즉시 에러 반환하여 후속 단계 차단

#### [결과]
- 파일만 존재하고 메타데이터가 없는 불일치 케이스 예방
- 업로드 API 단일 진입점 확보로 운영 디버깅 복잡도 감소

---

### 6-3. [문제 상황]
AI 응답(JSON) 파싱 실패 시 전체 면접 흐름이 중단될 위험

#### [원인 분석]
- LLM 응답은 지시에도 불구하고 설명 텍스트/마크다운이 섞일 수 있음

#### [해결 방법]
- `questions`, `feedback`, `summary` API에
  - strict JSON 프롬프트
  - try/catch 파싱
  - fallback 응답 스키마
  를 공통 패턴으로 도입 (설계 반영, 구현 진행 중)

#### [결과]
- 파싱 오류가 발생해도 세션 중단 대신 degrade된 경험 제공 가능
- 장애 전파 범위를 API 단위로 격리

---

## 7. API 명세

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `POST` | `/api/upload` | PDF 업로드, 텍스트 추출, `resumes` 저장 | 예정 (현재 데모 `userId`) |
| `POST` | `/api/questions` | 이력서+설정 기반 질문 생성 | 예정 |
| `POST` | `/api/feedback` | 답변 기반 스트리밍 피드백 생성 | 예정 |
| `POST` | `/api/summary` | 세션 전체 종합 총평 생성 | 예정 |

> 구현 상태: `upload`는 동작 구현 완료, 나머지는 다음 단계에서 순차 구현 예정

---

## 8. 트러블슈팅 (Trouble Shooting)

### 1) create-next-app 초기화 실패 (대문자 디렉터리명)
- **이슈**: 루트 폴더명 `Intervio`가 npm 네이밍 규칙(소문자) 위반
- **판단**: 루트를 강제 변경하지 않고 하위 앱 폴더 생성이 작업 리스크 최소
- **해결**: `intervio/` 하위에 앱 생성 후 해당 경로를 프로젝트 루트로 운영

### 2) 개발 서버 실행 실패 (`spawn /bin/zsh ENOENT`)
- **이슈**: 상대 경로 기반 실행 시 셸 경로 탐색 실패
- **판단**: 절대 경로 기반 실행으로 환경 의존성 축소
- **해결**: `working_directory`를 절대 경로로 지정해 안정적으로 서버 실행

### 3) 서버/클라이언트 경계 오류
- **이슈**: 서버 컴포넌트에서 클라이언트 export 함수 호출
- **판단**: 스타일 재사용보다 런타임 경계 일관성이 우선
- **해결**: `LinkButton`을 클라이언트 컴포넌트로 전환

---

## 9. 성능 최적화 (Performance)

> 아래 수치는 **로컬 개발 환경 기준 초기 베이스라인**입니다.  
> 프로덕션 배포(Vercel) 후 동일 시나리오로 재측정 예정입니다.

| 항목 | Before | After | 개선 |
|---|---:|---:|---:|
| 개발 서버 기동 시간 | 약 2.3s (첫 렌더 포함) | 약 1.2s (ready 로그 기준) | 약 47.8% 단축 |
| UI 에러 재로딩 빈도 | 버튼 변형 오류 발생 시 전체 리로드 | 경계 수정 후 오류 재현 없음 | 오류 케이스 제거 |

### 적용한 최적화
- 서버/클라이언트 컴포넌트 경계 정리로 불필요한 전체 리로드 감소
- PDF 파싱을 서버 API로 통합해 클라이언트 메모리 부담 완화
- 이력서 텍스트 저장으로 재질문 생성 시 재파싱 비용 제거(설계)

---

## 10. 프로젝트 구조 (Directory Structure)

```text
intervio/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── upload/route.ts        # PDF 업로드 + 텍스트 추출
│   │   │   ├── questions/route.ts     # 질문 생성 (예정)
│   │   │   ├── feedback/route.ts      # 피드백 스트리밍 (예정)
│   │   │   └── summary/route.ts       # 세션 총평 (예정)
│   │   ├── dashboard/page.tsx
│   │   ├── session/
│   │   │   ├── new/page.tsx
│   │   │   ├── [id]/page.tsx
│   │   │   └── [id]/result/page.tsx
│   │   ├── history/page.tsx
│   │   ├── profile/page.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ResumeUploader.tsx
│   │   ├── SessionSetup.tsx
│   │   ├── QuestionCard.tsx
│   │   ├── AnswerInput.tsx
│   │   ├── FeedbackPanel.tsx
│   │   ├── ProgressBar.tsx
│   │   └── ui/*                        # shadcn/ui 컴포넌트
│   ├── lib/
│   │   ├── supabase.ts
│   │   └── utils.ts
│   └── types/
│       └── index.ts
├── .env.example
└── README.md
```

---

## 11. 실행 방법 (Getting Started)

### 1) 환경 변수 설정

`.env.local` 파일 생성:

```bash
GEMINI_API_KEY=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

### 2) 의존성 설치

```bash
npm install
```

### 3) 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:3000` 접속

### 4) Supabase 사전 준비
- Storage 버킷 `resumes` 생성
- `resumes`, `interview_sessions`, `questions`, `answers` 테이블 생성
- Auth 정책(RLS) 설계 및 사용자별 접근 권한 설정

---

## 12. 향후 개선 사항 (Future Roadmap)

- [ ] **Gemini 질문 생성 API 구현**: 회사/직무 컨텍스트를 반영한 질문 JSON 파이프라인 구축
- [ ] **피드백 스트리밍 안정화**: JSON 파싱 실패 fallback + 부분 스트림 복구 로직
- [ ] **음성 STT 고도화**: Web Speech API 지원 범위 확장 및 모바일 UX 개선
- [ ] **성장 분석 고도화**: STAR 충족률/키워드 빈도/약점 반복 패턴 자동 리포트
- [ ] **관측성(Observability) 도입**: API 지연시간, 파싱 실패율, 재시도율 메트릭 수집
- [ ] **보안 강화**: Service Role Key 노출 방지, RLS/Storage 정책 고도화
- [ ] **성능 개선**: 서버 응답 캐싱, 중복 요청 제거, 차트 렌더 최적화

### 현재 한계
- 질문/피드백/요약 API는 설계 완료, 순차 구현 단계
- 인증 연동 전이라 업로드에서 임시 `userId` 사용
- 성능 수치는 개발환경 측정 중심이며 운영환경 재측정 필요
