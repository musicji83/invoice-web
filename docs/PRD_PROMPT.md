# 견적서 웹 뷰어 MVP - PRD 작성 메타 프롬프트

> 이 프롬프트를 Claude Code에 입력하면 견적서 웹 뷰어 MVP의 PRD 문서를 생성합니다.

---

## 프롬프트

```
당신은 시니어 프로덕트 매니저입니다.
아래 요구사항을 기반으로 "노션 견적서 웹 뷰어" MVP PRD 문서를 작성해주세요.

## 프로젝트 개요

### 목표
- 노션에서 작성한 견적서를 클라이언트가 웹에서 확인할 수 있는 서비스
- 클라이언트가 견적서를 PDF로 다운로드할 수 있는 기능 제공
- MVP 범위: 최소 기능으로 빠른 검증

### 사용자 페르소나
1. **관리자 (Admin)**: 노션에서 견적서를 작성하는 사람
2. **클라이언트 (Client)**: 웹 링크로 견적서를 확인하는 고객

## 기술 스택 (필수 준수)

프로젝트 참고: /Users/link4eeg/Desktop/FrontEnd/workspace/invoice-web/CLAUDE.md

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS v4 + shadcn/ui
- **State**: zustand
- **Forms**: react-hook-form + zod
- **Tables**: @tanstack/react-table
- **Dates**: date-fns (한국어 로케일)
- **PDF**: react-pdf 또는 @react-pdf/renderer
- **API**: Notion API (@notionhq/client)

## MVP 기능 범위

### P0 - 필수 (MVP 핵심)
1. **견적서 조회 페이지** (`/invoice/[id]`)
   - 노션 데이터베이스에서 견적서 데이터 fetch
   - 견적서 정보 표시 (고객명, 날짜, 품목, 금액 등)
   - 반응형 디자인 (모바일/데스크톱)

2. **PDF 다운로드**
   - 현재 보고 있는 견적서를 PDF로 다운로드
   - 한글 폰트 지원 필수

3. **견적서 데이터 구조**
   - 견적서 번호
   - 고객 정보 (회사명, 담당자, 연락처)
   - 견적 날짜 / 유효기간
   - 품목 리스트 (품명, 수량, 단가, 금액)
   - 합계 금액 (공급가액, 부가세, 총액)
   - 비고/특이사항

### P1 - 우선순위 높음 (MVP 이후)
- 견적서 상태 표시 (대기/승인/거절)
- 클라이언트 승인/거절 버튼
- 이메일 알림 연동

### P2 - 향후 (백로그)
- 견적서 목록 페이지
- 관리자 대시보드
- 견적서 템플릿 커스터마이징

## 페이지 구조

```
app/
├── page.tsx                    # 랜딩 (또는 리다이렉트)
├── invoice/
│   └── [id]/
│       └── page.tsx            # 견적서 상세 조회
├── api/
│   └── invoice/
│       └── [id]/
│           └── route.ts        # 견적서 API (Notion fetch)
```

## 컴포넌트 구조 (Atomic Design)

```
components/
├── ui/                         # shadcn/ui 컴포넌트
├── invoice/
│   ├── invoice-header.tsx      # 견적서 헤더 (번호, 날짜)
│   ├── invoice-client-info.tsx # 고객 정보 섹션
│   ├── invoice-items-table.tsx # 품목 테이블
│   ├── invoice-summary.tsx     # 합계 섹션
│   ├── invoice-footer.tsx      # 비고/서명
│   └── invoice-pdf-button.tsx  # PDF 다운로드 버튼
└── layout/
    └── invoice-layout.tsx      # 견적서 페이지 레이아웃
```

## 데이터 스키마 (Zod)

```typescript
// lib/schemas/invoice.ts
const invoiceItemSchema = z.object({
  id: z.string(),
  name: z.string(),           // 품명
  specification: z.string(),  // 규격
  quantity: z.number(),       // 수량
  unit: z.string(),           // 단위
  unitPrice: z.number(),      // 단가
  amount: z.number(),         // 금액
})

const invoiceSchema = z.object({
  id: z.string(),
  invoiceNumber: z.string(),        // 견적번호
  status: z.enum(['draft', 'sent', 'approved', 'rejected']),

  // 공급자 정보
  supplierName: z.string(),
  supplierBusinessNumber: z.string(),
  supplierAddress: z.string(),
  supplierContact: z.string(),

  // 고객 정보
  clientCompany: z.string(),
  clientName: z.string(),
  clientEmail: z.string().email(),
  clientPhone: z.string(),

  // 날짜
  issueDate: z.date(),
  validUntil: z.date(),

  // 품목
  items: z.array(invoiceItemSchema),

  // 금액
  subtotal: z.number(),       // 공급가액
  tax: z.number(),            // 부가세 (10%)
  total: z.number(),          // 총액

  // 기타
  notes: z.string().optional(),
  terms: z.string().optional(),
})
```

## Notion 데이터베이스 구조

노션 데이터베이스 속성 매핑:
| Notion Property | Type | 설명 |
|----------------|------|------|
| 견적번호 | Title | 고유 식별자 |
| 상태 | Select | draft/sent/approved/rejected |
| 고객사 | Text | 고객 회사명 |
| 담당자 | Text | 고객 담당자명 |
| 이메일 | Email | 고객 이메일 |
| 연락처 | Phone | 고객 전화번호 |
| 견적일 | Date | 견적서 발행일 |
| 유효기간 | Date | 견적 유효기간 |
| 품목 | Relation | 품목 DB 연결 |
| 공급가액 | Number | 세전 금액 |
| 부가세 | Formula | 공급가액 * 0.1 |
| 총액 | Formula | 공급가액 + 부가세 |
| 비고 | Text | 특이사항 |

## API 설계

### GET /api/invoice/[id]
- Notion API로 견적서 데이터 조회
- 응답: InvoiceSchema 형태의 JSON

### 환경변수
```env
NOTION_API_KEY=secret_xxx
NOTION_DATABASE_ID=xxx
```

## UI/UX 요구사항

1. **견적서 레이아웃**
   - A4 비율 유지 (웹/PDF 동일)
   - 인쇄 시 깔끔한 출력
   - 회사 로고/브랜딩 영역

2. **반응형**
   - 모바일: 세로 스크롤, 테이블 가로 스크롤
   - 데스크톱: A4 미리보기 형태

3. **PDF 다운로드**
   - 버튼 클릭 → PDF 생성 → 자동 다운로드
   - 파일명: `견적서_[번호]_[날짜].pdf`

## 성공 지표 (MVP)

- [ ] 노션 견적서 → 웹 페이지 정상 표시
- [ ] PDF 다운로드 정상 동작 (한글 깨짐 없음)
- [ ] 모바일/데스크톱 반응형 정상
- [ ] 로딩/에러 상태 처리

## 제약사항

1. 인증 없음 (MVP): 링크 공유 방식
2. 노션 API 속도 제한 고려
3. PDF 생성은 클라이언트 사이드 (서버 부하 감소)

## 산출물

위 요구사항을 기반으로 다음 구조의 PRD 문서를 작성해주세요:

1. **Executive Summary** - 프로젝트 한 줄 요약
2. **Problem Statement** - 해결하려는 문제
3. **Goals & Success Metrics** - 목표와 성공 지표
4. **User Stories** - 사용자 스토리 (Given-When-Then)
5. **Functional Requirements** - 기능 요구사항 (우선순위별)
6. **Technical Specifications** - 기술 명세
7. **Data Models** - 데이터 모델 (스키마)
8. **API Specifications** - API 명세
9. **UI/UX Wireframes** - 와이어프레임 (텍스트 기반)
10. **Timeline & Milestones** - 마일스톤 (시간 추정 없이 단계만)
11. **Risks & Mitigations** - 리스크와 대응책
12. **Out of Scope** - MVP 범위 외 항목

파일 위치: docs/PRD.md
```

---

## 사용 방법

1. 위 프롬프트를 복사하여 Claude Code에 입력
2. Claude Code가 `docs/PRD.md` 파일을 생성
3. 필요시 세부 내용 수정 요청

## 커스터마이징 포인트

필요에 따라 프롬프트에서 다음 항목을 수정하세요:

- **회사 정보**: 공급자 정보 기본값
- **브랜딩**: 로고, 색상 등
- **추가 필드**: 견적서에 필요한 추가 항목
- **인증 방식**: MVP 이후 인증 추가 시
