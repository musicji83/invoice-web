# 노션 견적서 웹 뷰어 - 개발 로드맵

> **Version**: 2.0.0
> **Last Updated**: 2025-11-28
> **Task Manager**: Shrimp Task Manager 연동

---

## 📋 목차

1. [프로젝트 개요](#프로젝트-개요)
2. [개발 순서 철학](#개발-순서-철학)
3. [Phase 1: 프로젝트 골격](#phase-1-프로젝트-골격)
4. [Phase 2: 공통 모듈](#phase-2-공통-모듈)
5. [Phase 3: 핵심 기능](#phase-3-핵심-기능)
6. [Phase 4: 추가 기능](#phase-4-추가-기능)
7. [Post-MVP 로드맵](#post-mvp-로드맵)
8. [기술적 의존성](#기술적-의존성)

---

## 프로젝트 개요

### 🎯 핵심 목표
노션에서 작성한 견적서를 클라이언트가 웹 링크로 확인하고 PDF로 다운로드할 수 있는 서비스

### 📊 MVP 성공 지표

| 지표 | 목표치 |
|------|--------|
| 견적서 로딩 성공률 | 99% 이상 |
| PDF 다운로드 성공률 | 95% 이상 |
| 페이지 로드 시간 | 3초 이내 |
| 한글 렌더링 정상 | 100% |

### 🛠️ 기술 스택

| 분류 | 기술 |
|------|------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript (strict mode) |
| **Styling** | TailwindCSS v4 + shadcn/ui |
| **CMS** | Notion API (@notionhq/client) |
| **PDF** | @react-pdf/renderer |
| **Tables** | @tanstack/react-table |
| **Dates** | date-fns (ko locale) |

---

## 개발 순서 철학

### 왜 이 순서로 개발하나요?

```
🏗️ 건물을 짓는 것과 같아요!

1단계: 땅 다지기 (프로젝트 골격)
   └── 타입 정의, 라우트 골격 → 기초 없이는 건물을 지을 수 없어요

2단계: 배관/전기 설치 (공통 모듈)
   └── Notion 연동, 데이터 변환 → 모든 기능에서 공통으로 사용해요

3단계: 핵심 공간 만들기 (핵심 기능)
   └── UI 컴포넌트 → 사용자가 실제로 보는 화면이에요

4단계: 부가 시설 추가 (추가 기능)
   └── PDF 생성 → 있으면 좋은 기능을 추가해요
```

### 개발 단계 흐름도

```
┌───────────────────────────────────────────────────────────────────┐
│  Phase 1        Phase 2        Phase 3        Phase 4             │
│  골격 (3) ────▶ 공통 (4) ────▶ 핵심 (4) ────▶ 추가 (2)           │
│                                                                    │
│  ┌────────┐    ┌────────┐    ┌──────────┐   ┌─────────┐          │
│  │ Types  │    │ Notion │    │ Header   │   │ PDF     │          │
│  │ Routes │    │ Extract│    │ Client   │   │ Button  │          │
│  │ API    │    │ Trans  │    │ Table    │   │ API     │          │
│  └────────┘    │ Hook   │    │ Summary  │   └─────────┘          │
│                └────────┘    └──────────┘                         │
│                                                                    │
│  Total: 13 Tasks                                                  │
└───────────────────────────────────────────────────────────────────┘
```

---

## Phase 1: 프로젝트 골격

### 🎯 목표
프로젝트의 기본 구조와 타입 시스템 구축

### 📝 태스크 목록 (3개)

#### 1.1 TypeScript 타입 정의
- **Task ID**: `33989da9-c81e-4ece-a641-a7a3941fa52f`
- **파일**: `types/quote.ts`
- **내용**:
  ```typescript
  // 🎯 견적서의 "설계도" 역할
  interface Quote {
    id: string;              // 노션 페이지 ID
    quoteNumber: string;     // 견적번호 (Q-2024-001)
    customer: Customer;      // 고객 정보
    quoteDate: string;       // 견적일
    validUntil: string;      // 유효기간
    items: QuoteItem[];      // 품목 리스트
    subtotal: number;        // 공급가액
    tax: number;             // 부가세
    total: number;           // 총액
    status: string;          // 상태
    notes?: string;          // 비고
  }

  interface QuoteItem {
    name: string;            // 품목명
    description?: string;    // 설명
    quantity: number;        // 수량
    unitPrice: number;       // 단가
    amount: number;          // 금액
  }

  interface Customer {
    companyName: string;     // 회사명
    contactName: string;     // 담당자
    email?: string;          // 이메일
    phone?: string;          // 전화번호
  }
  ```

#### 1.2 견적서 페이지 라우트 골격
- **Task ID**: `f6cf250f-e4a5-4b10-8970-59446ca9f71b`
- **파일**: `app/invoice/[id]/page.tsx`
- **의존성**: 1.1
- **내용**:
  ```typescript
  // 🎯 Server Component로 견적서 페이지 구성
  // params에서 ID를 받아 데이터 페칭 준비
  interface PageProps {
    params: Promise<{ id: string }>
  }
  ```

#### 1.3 견적서 API 라우트 골격
- **Task ID**: `691ba52c-4a13-45d7-a58d-2f124db7b5eb`
- **파일**: `app/api/invoice/[id]/route.ts`
- **의존성**: 1.1
- **내용**:
  ```typescript
  // 🎯 GET 핸들러로 견적서 데이터 반환
  // 추후 Notion API 연동
  ```

### ✅ 완료 조건
- [ ] Quote, QuoteItem, Customer 타입 정의 완료
- [ ] `/invoice/[id]` 라우트 접근 가능
- [ ] `/api/invoice/[id]` API 응답 정상

### 📁 산출물
```
types/
└── quote.ts          # 타입 정의

app/
├── invoice/
│   └── [id]/
│       └── page.tsx  # 페이지 골격
└── api/
    └── invoice/
        └── [id]/
            └── route.ts  # API 골격
```

---

## Phase 2: 공통 모듈

### 🎯 목표
Notion API 연동 및 데이터 변환 파이프라인 구축

### 📝 태스크 목록 (4개)

#### 2.1 노션 클라이언트 설정
- **Task ID**: `587ff379-a9cd-4b2c-899a-e2f038d0845c`
- **파일**: `lib/notion.ts`
- **의존성**: 1.3
- **내용**:
  ```typescript
  // 🎯 노션과 연결하는 "전화선" 역할
  import { Client } from "@notionhq/client"

  export const notion = new Client({
    auth: process.env.NOTION_API_KEY,
  })
  ```

#### 2.2 노션 프로퍼티 추출 유틸리티
- **Task ID**: `4a94a91e-a62f-48d1-9d97-20934d5019b6`
- **파일**: `lib/notion/extractors.ts`
- **의존성**: 2.1
- **내용**:
  ```typescript
  // 🎯 노션 프로퍼티 타입별 값 추출
  // title, rich_text, number, date, select, email, phone_number
  export function extractTitle(prop): string { ... }
  export function extractRichText(prop): string { ... }
  export function extractNumber(prop): number { ... }
  // ... 각 타입별 추출 함수
  ```

#### 2.3 노션 데이터 변환기
- **Task ID**: `895c48ee-fa74-4f78-b632-e369f2030c0a`
- **파일**: `lib/notion/transformers.ts`
- **의존성**: 2.2
- **내용**:
  ```typescript
  // 🎯 노션 페이지 → Quote 타입 변환
  // extractors를 활용한 데이터 매핑
  export function transformToQuote(page): Quote { ... }
  ```

#### 2.4 견적서 데이터 페칭 훅
- **Task ID**: `a8fd3a5a-e5c9-4f5b-aee0-345041489c11`
- **파일**: `lib/hooks/use-invoice.ts`
- **의존성**: 2.3
- **내용**:
  ```typescript
  // 🎯 API에서 견적서 데이터 페칭
  // 로딩, 에러, 데이터 상태 관리
  export function useInvoice(id: string) {
    return { data, isLoading, error }
  }
  ```

### ✅ 완료 조건
- [ ] Notion API 연결 테스트 성공
- [ ] 모든 프로퍼티 타입 추출 함수 구현
- [ ] Quote 타입으로 변환 성공
- [ ] useInvoice 훅 정상 동작

### 📁 산출물
```
lib/
├── notion.ts                 # 클라이언트
├── notion/
│   ├── extractors.ts         # 추출 유틸리티
│   └── transformers.ts       # 변환기
└── hooks/
    └── use-invoice.ts        # 페칭 훅
```

---

## Phase 3: 핵심 기능

### 🎯 목표
견적서 UI 컴포넌트 개발 - 사용자가 실제로 보는 화면

### 📝 태스크 목록 (4개)

#### 3.1 견적서 헤더 컴포넌트
- **Task ID**: `985e00c5-dd98-4850-ae8e-7afc13fdf4bb`
- **파일**: `components/invoice/invoice-header.tsx`
- **의존성**: 2.4
- **UI 미리보기**:
  ```
  ┌────────────────────────────────────────┐
  │  📄 견적서              [상태 Badge]   │
  │  견적번호: Q-2024-001                  │
  │  견적일: 2024.01.15 | 유효: 2024.02.15 │
  └────────────────────────────────────────┘
  ```
- **사용 컴포넌트**: Badge, formatDate

#### 3.2 고객 정보 카드 컴포넌트
- **Task ID**: `aa8e779c-668d-4247-99af-00fd046b26e4`
- **파일**: `components/invoice/invoice-client-info.tsx`
- **의존성**: 3.1
- **UI 미리보기**:
  ```
  ┌────────────────────────────────────────┐
  │  고객 정보                              │
  │  ─────────────────────────────────────  │
  │  회사명: ○○주식회사                     │
  │  담당자: 홍길동                          │
  │  이메일: client@example.com            │
  │  전화번호: 010-1234-5678               │
  └────────────────────────────────────────┘
  ```
- **사용 컴포넌트**: Card, formatPhoneNumber

#### 3.3 품목 테이블 컴포넌트
- **Task ID**: `4b92880b-82a3-4ba3-b714-b93a59aa9c08`
- **파일**: `components/invoice/invoice-items-table.tsx`
- **의존성**: 3.2
- **UI 미리보기**:
  ```
  ┌──────────────────────────────────────────────────────┐
  │  품목명      │ 수량 │   단가    │     금액     │
  │──────────────│──────│───────────│──────────────│
  │  웹 개발     │  1   │ 5,000,000 │   5,000,000  │
  │  유지보수    │  12  │   100,000 │   1,200,000  │
  └──────────────────────────────────────────────────────┘
  ```
- **사용 컴포넌트**: Table, formatNumber, formatCurrency

#### 3.4 합계 섹션 컴포넌트
- **Task ID**: `930fea16-3cd6-444e-8a8c-191772e3ef25`
- **파일**: `components/invoice/invoice-summary.tsx`
- **의존성**: 3.3
- **UI 미리보기**:
  ```
  ┌────────────────────────────────────────┐
  │           공급가액:      6,200,000 원  │
  │           부가세(10%):     620,000 원  │
  │  ─────────────────────────────────────  │
  │           총액:        ₩6,820,000     │
  └────────────────────────────────────────┘
  ```
- **사용 컴포넌트**: Card, formatCurrency (총액 강조)

### ✅ 완료 조건
- [ ] `/invoice/[id]` 경로에서 견적서 조회 가능
- [ ] 모든 데이터 필드 정상 표시
- [ ] 금액 포맷팅 (천 단위 콤마, 원화 표시)
- [ ] 날짜 포맷팅 (한국어 형식)

### 📁 산출물
```
components/
└── invoice/
    ├── invoice-header.tsx       # 헤더
    ├── invoice-client-info.tsx  # 고객 정보
    ├── invoice-items-table.tsx  # 품목 테이블
    └── invoice-summary.tsx      # 합계
```

---

## Phase 4: 추가 기능

### 🎯 목표
PDF 다운로드 기능 구현 (한글 폰트 지원)

### 📝 태스크 목록 (2개)

#### 4.1 PDF 다운로드 버튼 컴포넌트
- **Task ID**: `27633c64-921e-402a-9938-c1c704b6eebd`
- **파일**: `components/invoice/invoice-pdf-button.tsx`
- **의존성**: 3.4
- **내용**:
  ```typescript
  // 🎯 클릭 시 /api/invoice/[id]/pdf 호출
  // 파일명: 견적서_Q-2024-001_20240115.pdf
  // 로딩 상태 표시 (다운로드 중...)
  ```
- **사용 컴포넌트**: Button, Loader2 (lucide-react)

#### 4.2 PDF 생성 API
- **Task ID**: `822296f9-3eb3-4a78-a107-5abd34b54df5`
- **파일**: `app/api/invoice/[id]/pdf/route.ts`
- **의존성**: 4.1
- **내용**:
  ```typescript
  // 🎯 @react-pdf/renderer로 PDF 생성
  // 한글 폰트: Noto Sans KR 지원
  // Content-Type: application/pdf
  ```

### ✅ 완료 조건
- [ ] PDF 다운로드 버튼 정상 동작
- [ ] PDF 내 한글 렌더링 정상
- [ ] A4 사이즈 (210mm x 297mm) 준수

### 📁 산출물
```
components/
└── invoice/
    └── invoice-pdf-button.tsx  # 다운로드 버튼

app/
└── api/
    └── invoice/
        └── [id]/
            └── pdf/
                └── route.ts    # PDF 생성 API

public/
└── fonts/
    └── NotoSansKR-*.woff2      # 한글 폰트 (필요시)
```

---

## Post-MVP 로드맵

### P1 - 우선순위 높음

| 기능 | 설명 | 복잡도 |
|------|------|--------|
| 견적서 상태 표시 | 대기/승인/거절 상태 배지 | 낮음 |
| 승인/거절 버튼 | 클라이언트 의사결정 기능 | 중간 |
| 이메일 알림 | 상태 변경 시 알림 발송 | 높음 |
| 반응형 디자인 | 모바일/태블릿/데스크톱 | 중간 |
| 인쇄 최적화 | @media print CSS | 낮음 |

### P2 - 향후 백로그

| 기능 | 설명 | 복잡도 |
|------|------|--------|
| 견적서 목록 페이지 | 관리자용 전체 리스트 | 중간 |
| 관리자 대시보드 | 통계 및 관리 화면 | 높음 |
| 템플릿 커스터마이징 | 디자인 변경 | 높음 |
| 다국어 지원 | 영문 견적서 | 중간 |

---

## 기술적 의존성

### 의존성 그래프

```
Phase 1 (골격)
├── 1.1 타입 정의 ─────────────────────┐
│       ↓                              │
├── 1.2 페이지 라우트 (의존: 1.1)      │
│       ↓                              │
└── 1.3 API 라우트 (의존: 1.1)         │
        ↓                              │
Phase 2 (공통)                         │
├── 2.1 Notion 클라이언트 (의존: 1.3)  │
│       ↓                              │
├── 2.2 프로퍼티 추출 (의존: 2.1)      │
│       ↓                              │
├── 2.3 데이터 변환 (의존: 2.2)        │
│       ↓                              │
└── 2.4 데이터 훅 (의존: 2.3)          │
        ↓                              │
Phase 3 (핵심)                         │
├── 3.1 헤더 (의존: 2.4)               │
│       ↓                              │
├── 3.2 고객정보 (의존: 3.1)           │
│       ↓                              │
├── 3.3 품목테이블 (의존: 3.2)         │
│       ↓                              │
└── 3.4 합계 (의존: 3.3)               │
        ↓                              │
Phase 4 (추가)                         │
├── 4.1 PDF 버튼 (의존: 3.4)           │
│       ↓                              │
└── 4.2 PDF API (의존: 4.1) ───────────┘
```

### Phase별 의존성 요약

| Phase | 태스크 수 | 필수 선행 항목 |
|-------|----------|----------------|
| Phase 1 | 3개 | (시작점) |
| Phase 2 | 4개 | 타입 정의, API 라우트 |
| Phase 3 | 4개 | Notion 연동, 데이터 훅 |
| Phase 4 | 2개 | 모든 UI 컴포넌트 |

---

## 리스크 관리

| 리스크 | 영향도 | 대응 방안 | Phase |
|--------|--------|-----------|-------|
| Notion API 속도 제한 | 높음 | ISR 캐싱 (revalidate: 60) | 2 |
| PDF 한글 깨짐 | 높음 | Noto Sans KR 폰트 번들링 | 4 |
| Notion DB 구조 변경 | 중간 | Zod 스키마 검증 + 에러 핸들링 | 2 |
| 대용량 품목 리스트 | 중간 | 가상화 또는 페이지네이션 | 3 |

---

## 변경 이력

| 버전 | 날짜 | 변경 내용 |
|------|------|----------|
| 1.0.0 | 2025-11-26 | 최초 작성 |
| 1.1.0 | 2025-11-26 | 개발 순서 재구성 |
| 2.0.0 | 2025-11-28 | Shrimp Task Manager 태스크 기반 재작성 (13개 태스크) |
