# 노션 견적서 웹 뷰어 MVP - PRD

> **Product Requirements Document**
> Version: 1.0.0
> Last Updated: 2025-11-26

---

## 1. Executive Summary

**노션에서 작성한 견적서를 클라이언트가 웹 링크로 확인하고 PDF로 다운로드할 수 있는 서비스**

관리자는 익숙한 노션 환경에서 견적서를 작성하고, 생성된 고유 링크를 클라이언트에게 공유합니다. 클라이언트는 별도 로그인 없이 웹에서 견적서를 확인하고 PDF로 다운로드할 수 있습니다.

---

## 2. Problem Statement

### 현재 문제점

| 문제 | 영향 |
|------|------|
| 견적서를 이메일 첨부 파일로 전송 | 버전 관리 어려움, 분실 위험 |
| 엑셀/워드로 견적서 작성 | 포맷 불일치, 협업 어려움 |
| 클라이언트가 견적서 확인하려면 파일 다운로드 필요 | 모바일 환경에서 불편 |
| 견적서 수정 시 재전송 필요 | 혼란 및 비효율 |

### 해결 방안

- 노션을 견적서 작성 도구로 활용 (익숙한 UI, 실시간 협업)
- 고유 URL로 견적서 공유 (항상 최신 버전)
- 웹 뷰어로 어디서든 확인 가능
- PDF 다운로드로 공식 문서 제공

---

## 3. Goals & Success Metrics

### 목표

| 구분 | 목표 |
|------|------|
| **Primary** | 노션 견적서를 웹에서 조회 가능하게 하기 |
| **Secondary** | PDF 다운로드 기능 제공 |
| **Tertiary** | 모바일/데스크톱 반응형 지원 |

### 성공 지표 (MVP)

| 지표 | 기준 |
|------|------|
| 견적서 로딩 성공률 | 99% 이상 |
| PDF 다운로드 성공률 | 95% 이상 |
| 페이지 로드 시간 | 3초 이내 |
| 한글 렌더링 정상 | 100% |

---

## 4. User Stories

### US-01: 견적서 웹 조회

```gherkin
Feature: 견적서 웹 조회

Scenario: 클라이언트가 공유받은 링크로 견적서를 확인한다
  Given 관리자가 노션에 견적서를 작성했다
  And 클라이언트에게 견적서 링크를 공유했다
  When 클라이언트가 링크를 클릭한다
  Then 견적서 상세 정보가 웹 페이지에 표시된다
  And 고객 정보, 품목, 금액이 모두 보인다
```

### US-02: PDF 다운로드

```gherkin
Feature: PDF 다운로드

Scenario: 클라이언트가 견적서를 PDF로 다운로드한다
  Given 클라이언트가 견적서 페이지를 보고 있다
  When "PDF 다운로드" 버튼을 클릭한다
  Then PDF 파일이 자동으로 다운로드된다
  And 파일명은 "견적서_[번호]_[날짜].pdf" 형식이다
  And 한글이 깨지지 않는다
```

### US-03: 모바일 조회

```gherkin
Feature: 모바일 반응형

Scenario: 클라이언트가 모바일에서 견적서를 확인한다
  Given 클라이언트가 모바일 기기를 사용한다
  When 견적서 링크에 접속한다
  Then 모바일에 최적화된 레이아웃으로 표시된다
  And 품목 테이블은 가로 스크롤이 가능하다
```

### US-04: 에러 처리

```gherkin
Feature: 에러 처리

Scenario: 존재하지 않는 견적서 접근
  Given 클라이언트가 잘못된 견적서 ID로 접근한다
  When 페이지가 로드된다
  Then "견적서를 찾을 수 없습니다" 메시지가 표시된다
  And 홈으로 돌아가기 버튼이 제공된다
```

---

## 5. Functional Requirements

### P0 - 필수 (MVP 핵심)

| ID | 기능 | 설명 | 수용 기준 |
|----|------|------|-----------|
| FR-001 | 견적서 조회 | 노션 DB에서 견적서 데이터 fetch | 모든 필드 정상 표시 |
| FR-002 | 견적서 렌더링 | 견적서 정보를 웹 페이지에 표시 | A4 비율 레이아웃 |
| FR-003 | PDF 다운로드 | 현재 견적서를 PDF로 생성 | 한글 폰트 정상 |
| FR-004 | 반응형 디자인 | 모바일/태블릿/데스크톱 지원 | 모든 디바이스 정상 |
| FR-005 | 로딩 상태 | 데이터 로딩 중 스켈레톤 표시 | UX 개선 |
| FR-006 | 에러 처리 | 404, 네트워크 에러 처리 | 사용자 친화적 메시지 |

### P1 - 우선순위 높음 (MVP 이후)

| ID | 기능 | 설명 |
|----|------|------|
| FR-101 | 견적서 상태 | 대기/승인/거절 상태 표시 |
| FR-102 | 승인/거절 버튼 | 클라이언트 의사결정 기능 |
| FR-103 | 이메일 알림 | 상태 변경 시 알림 발송 |

### P2 - 향후 (백로그)

| ID | 기능 | 설명 |
|----|------|------|
| FR-201 | 견적서 목록 | 관리자용 견적서 리스트 |
| FR-202 | 대시보드 | 통계 및 관리 화면 |
| FR-203 | 템플릿 | 견적서 디자인 커스터마이징 |

---

## 6. Technical Specifications

### 기술 스택

| 영역 | 기술 | 버전 |
|------|------|------|
| Framework | Next.js (App Router) | 16.x |
| Language | TypeScript | 5.x |
| Styling | TailwindCSS | 4.x |
| UI Components | shadcn/ui | latest |
| State | zustand | 5.x |
| Forms | react-hook-form + zod | latest |
| Tables | @tanstack/react-table | 8.x |
| Dates | date-fns | 4.x |
| PDF | @react-pdf/renderer | latest |
| API | @notionhq/client | latest |

### 디렉토리 구조

```
app/
├── page.tsx                      # 랜딩 페이지
├── invoice/
│   └── [id]/
│       ├── page.tsx              # 견적서 상세 (SSR)
│       ├── loading.tsx           # 로딩 UI
│       └── error.tsx             # 에러 UI
├── api/
│   └── invoice/
│       └── [id]/
│           └── route.ts          # Notion API 프록시

components/
├── ui/                           # shadcn/ui 컴포넌트
├── invoice/
│   ├── invoice-header.tsx        # 견적서 헤더
│   ├── invoice-supplier-info.tsx # 공급자 정보
│   ├── invoice-client-info.tsx   # 고객 정보
│   ├── invoice-items-table.tsx   # 품목 테이블
│   ├── invoice-summary.tsx       # 금액 합계
│   ├── invoice-footer.tsx        # 비고/약관
│   ├── invoice-pdf-button.tsx    # PDF 다운로드 버튼
│   └── invoice-pdf-document.tsx  # PDF 템플릿
└── layout/
    └── invoice-layout.tsx        # 견적서 레이아웃

lib/
├── utils.ts                      # cn() 유틸리티
├── utils/
│   └── format.ts                 # 날짜/숫자 포맷팅
├── schemas/
│   └── invoice.ts                # Zod 스키마
├── notion/
│   ├── client.ts                 # Notion 클라이언트
│   └── mapper.ts                 # 데이터 변환
└── types/
    └── invoice.ts                # TypeScript 타입
```

### 환경 변수

```env
# Notion API
NOTION_API_KEY=secret_xxx
NOTION_INVOICE_DATABASE_ID=xxx
NOTION_ITEMS_DATABASE_ID=xxx

# App
NEXT_PUBLIC_BASE_URL=https://invoice.example.com
```

---

## 7. Data Models

### Invoice Schema

```typescript
// lib/schemas/invoice.ts
import { z } from "zod"

// 품목 스키마
export const invoiceItemSchema = z.object({
  id: z.string(),
  name: z.string(),              // 품명
  specification: z.string(),     // 규격
  quantity: z.number(),          // 수량
  unit: z.string(),              // 단위 (EA, SET 등)
  unitPrice: z.number(),         // 단가
  amount: z.number(),            // 금액 (수량 * 단가)
})

// 견적서 상태
export const invoiceStatusSchema = z.enum([
  'draft',     // 작성중
  'sent',      // 발송완료
  'approved',  // 승인
  'rejected',  // 거절
])

// 견적서 스키마
export const invoiceSchema = z.object({
  // 기본 정보
  id: z.string(),
  invoiceNumber: z.string(),     // 견적번호 (예: QT-2025-001)
  status: invoiceStatusSchema,

  // 공급자 정보
  supplier: z.object({
    name: z.string(),            // 상호
    businessNumber: z.string(),  // 사업자등록번호
    representative: z.string(),  // 대표자
    address: z.string(),         // 주소
    phone: z.string(),           // 전화번호
    email: z.string().email(),   // 이메일
  }),

  // 고객 정보
  client: z.object({
    company: z.string(),         // 고객사
    name: z.string(),            // 담당자
    phone: z.string(),           // 연락처
    email: z.string().email(),   // 이메일
  }),

  // 날짜
  issueDate: z.string(),         // 견적일
  validUntil: z.string(),        // 유효기간

  // 품목
  items: z.array(invoiceItemSchema),

  // 금액
  subtotal: z.number(),          // 공급가액
  taxRate: z.number().default(0.1), // 부가세율 (10%)
  tax: z.number(),               // 부가세
  total: z.number(),             // 총액

  // 기타
  notes: z.string().optional(),  // 비고
  terms: z.string().optional(),  // 거래조건
})

// 타입 추출
export type InvoiceItem = z.infer<typeof invoiceItemSchema>
export type InvoiceStatus = z.infer<typeof invoiceStatusSchema>
export type Invoice = z.infer<typeof invoiceSchema>
```

### Notion Property Mapping

| 앱 필드 | Notion Property | Type |
|---------|-----------------|------|
| invoiceNumber | 견적번호 | Title |
| status | 상태 | Select |
| client.company | 고객사 | Text |
| client.name | 담당자 | Text |
| client.email | 이메일 | Email |
| client.phone | 연락처 | Phone |
| issueDate | 견적일 | Date |
| validUntil | 유효기간 | Date |
| items | 품목 | Relation |
| subtotal | 공급가액 | Number |
| tax | 부가세 | Formula |
| total | 총액 | Formula |
| notes | 비고 | Text |

---

## 8. API Specifications

### GET /api/invoice/[id]

견적서 상세 조회

**Request**
```
GET /api/invoice/abc123
```

**Response (200 OK)**
```json
{
  "success": true,
  "data": {
    "id": "abc123",
    "invoiceNumber": "QT-2025-001",
    "status": "sent",
    "supplier": {
      "name": "주식회사 예시",
      "businessNumber": "123-45-67890",
      "representative": "홍길동",
      "address": "서울시 강남구 테헤란로 123",
      "phone": "02-1234-5678",
      "email": "contact@example.com"
    },
    "client": {
      "company": "고객사 주식회사",
      "name": "김고객",
      "phone": "010-1234-5678",
      "email": "client@customer.com"
    },
    "issueDate": "2025-11-26",
    "validUntil": "2025-12-26",
    "items": [
      {
        "id": "item1",
        "name": "웹 개발 서비스",
        "specification": "프론트엔드 개발",
        "quantity": 1,
        "unit": "식",
        "unitPrice": 5000000,
        "amount": 5000000
      }
    ],
    "subtotal": 5000000,
    "taxRate": 0.1,
    "tax": 500000,
    "total": 5500000,
    "notes": "결제 조건: 계약금 50%, 잔금 50%"
  }
}
```

**Response (404 Not Found)**
```json
{
  "success": false,
  "error": {
    "code": "INVOICE_NOT_FOUND",
    "message": "견적서를 찾을 수 없습니다"
  }
}
```

**Response (500 Server Error)**
```json
{
  "success": false,
  "error": {
    "code": "NOTION_API_ERROR",
    "message": "데이터를 불러오는 중 오류가 발생했습니다"
  }
}
```

---

## 9. UI/UX Wireframes

### 견적서 페이지 레이아웃 (Desktop)

```
┌─────────────────────────────────────────────────────────────┐
│  [Logo]                              [PDF 다운로드 버튼]     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                     견  적  서                       │   │
│  │                                                      │   │
│  │  견적번호: QT-2025-001          견적일: 2025-11-26  │   │
│  │                                  유효기간: 2025-12-26│   │
│  ├──────────────────────────────────────────────────────┤   │
│  │  [공급자 정보]              │  [고객 정보]           │   │
│  │  상호: 주식회사 예시        │  고객사: 고객 주식회사 │   │
│  │  사업자번호: 123-45-67890   │  담당자: 김고객        │   │
│  │  대표자: 홍길동             │  연락처: 010-1234-5678 │   │
│  │  주소: 서울시 강남구...     │  이메일: client@...    │   │
│  ├──────────────────────────────────────────────────────┤   │
│  │  No │ 품명          │ 규격    │ 수량 │ 단가    │ 금액   │   │
│  │  ───┼───────────────┼─────────┼──────┼─────────┼──────  │   │
│  │  1  │ 웹 개발 서비스│ 프론트  │ 1    │5,000,000│5,000,000│   │
│  │  2  │ 디자인 서비스 │ UI/UX   │ 1    │2,000,000│2,000,000│   │
│  ├──────────────────────────────────────────────────────┤   │
│  │                              공급가액: ₩7,000,000    │   │
│  │                              부가세(10%): ₩700,000   │   │
│  │                              ─────────────────────   │   │
│  │                              총액: ₩7,700,000        │   │
│  ├──────────────────────────────────────────────────────┤   │
│  │  [비고]                                              │   │
│  │  결제 조건: 계약금 50%, 잔금 50%                     │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 견적서 페이지 레이아웃 (Mobile)

```
┌─────────────────────────┐
│ [Logo]     [PDF 버튼]   │
├─────────────────────────┤
│      견  적  서         │
│                         │
│ 견적번호: QT-2025-001   │
│ 견적일: 2025-11-26      │
│ 유효기간: 2025-12-26    │
├─────────────────────────┤
│ ▼ 공급자 정보           │
│   상호: 주식회사 예시   │
│   사업자번호: 123-45... │
│   ...                   │
├─────────────────────────┤
│ ▼ 고객 정보             │
│   고객사: 고객 주식회사 │
│   담당자: 김고객        │
│   ...                   │
├─────────────────────────┤
│ ▼ 품목 (가로 스크롤 →)  │
│ ┌─────────────────────┐ │
│ │ No│품명    │금액    │ │
│ │ 1 │웹 개발 │5,000...│ │
│ │ 2 │디자인  │2,000...│ │
│ └─────────────────────┘ │
├─────────────────────────┤
│ 공급가액:    ₩7,000,000 │
│ 부가세:        ₩700,000 │
│ ───────────────────────│
│ 총액:        ₩7,700,000 │
├─────────────────────────┤
│ [비고]                  │
│ 결제 조건: 계약금 50%...│
└─────────────────────────┘
```

### 로딩 상태

```
┌─────────────────────────────────────────┐
│  [Logo]                                 │
├─────────────────────────────────────────┤
│                                         │
│  ┌─────────────────────────────────┐   │
│  │  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │   │
│  │                                  │   │
│  │  ░░░░░░░░       ░░░░░░░░░░░░░  │   │
│  │  ░░░░░░░░░░░    ░░░░░░░░░░░░░  │   │
│  │                                  │   │
│  │  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │   │
│  │  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │   │
│  │  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │   │
│  │                                  │   │
│  │                    ░░░░░░░░░░░  │   │
│  └─────────────────────────────────┘   │
│                                         │
└─────────────────────────────────────────┘
```

### 에러 상태

```
┌─────────────────────────────────────────┐
│  [Logo]                                 │
├─────────────────────────────────────────┤
│                                         │
│           ┌───────────────┐             │
│           │      ⚠️       │             │
│           │               │             │
│           │  견적서를     │             │
│           │  찾을 수      │             │
│           │  없습니다     │             │
│           │               │             │
│           │ [홈으로 가기] │             │
│           └───────────────┘             │
│                                         │
└─────────────────────────────────────────┘
```

---

## 10. Timeline & Milestones

### Phase 1: Foundation

- [ ] 프로젝트 셋업 및 환경 구성
- [ ] Notion API 연동 및 테스트
- [ ] 데이터 스키마 및 타입 정의
- [ ] Notion 데이터 매핑 유틸리티

### Phase 2: Core Features

- [ ] 견적서 상세 페이지 구현
- [ ] 견적서 컴포넌트 개발 (Header, Items, Summary)
- [ ] API Route 구현
- [ ] 로딩/에러 상태 처리

### Phase 3: PDF & Polish

- [ ] PDF 생성 기능 구현
- [ ] 한글 폰트 적용 및 테스트
- [ ] 반응형 디자인 완성
- [ ] 인쇄 스타일 최적화

### Phase 4: QA & Launch

- [ ] 통합 테스트
- [ ] 성능 최적화
- [ ] 버그 수정
- [ ] 배포

---

## 11. Risks & Mitigations

| 리스크 | 영향도 | 발생확률 | 대응 방안 |
|--------|--------|----------|-----------|
| Notion API 속도 제한 | 높음 | 중간 | 캐싱 전략 적용 (ISR/SWR) |
| PDF 한글 깨짐 | 높음 | 높음 | Noto Sans KR 폰트 번들링 |
| Notion DB 구조 변경 | 중간 | 낮음 | 스키마 검증 + 에러 핸들링 |
| 대용량 품목 리스트 | 중간 | 낮음 | 페이지네이션 또는 가상화 |
| 모바일 PDF 다운로드 이슈 | 중간 | 중간 | 브라우저별 테스트 + 대안 제공 |

### 기술적 고려사항

1. **Notion API Rate Limit**: 3 requests/second
   - 해결: ISR (Incremental Static Regeneration) 적용
   - `revalidate: 60` (1분 캐시)

2. **PDF 생성 성능**
   - 클라이언트 사이드 생성 (서버 부하 감소)
   - 웹 워커 활용 검토

3. **한글 폰트**
   - Noto Sans KR 서브셋 사용
   - 폰트 파일 크기 최적화

---

## 12. Out of Scope (MVP 범위 외)

다음 기능은 MVP에 포함되지 않습니다:

### 인증 & 권한
- 로그인/회원가입
- 접근 권한 관리
- 링크 만료 기능

### 관리 기능
- 견적서 목록 페이지
- 관리자 대시보드
- 견적서 생성/수정 UI

### 알림 & 연동
- 이메일 알림
- 슬랙 연동
- 카카오톡 알림

### 고급 기능
- 견적서 템플릿 커스터마이징
- 다국어 지원
- 견적서 비교
- 버전 히스토리

### 분석
- 견적서 조회 통계
- 전환율 분석

---

## Appendix

### A. 참고 자료

- [Next.js App Router Docs](https://nextjs.org/docs)
- [Notion API Docs](https://developers.notion.com/)
- [react-pdf Documentation](https://react-pdf.org/)
- [shadcn/ui Components](https://ui.shadcn.com/)

### B. 용어 정의

| 용어 | 정의 |
|------|------|
| 견적서 (Invoice/Quote) | 거래 전 제품/서비스의 예상 비용을 명시한 문서 |
| 공급가액 | 부가세를 제외한 순수 거래 금액 |
| 부가세 | 공급가액의 10% (대한민국 기준) |

### C. 변경 이력

| 버전 | 날짜 | 변경 내용 | 작성자 |
|------|------|----------|--------|
| 1.0.0 | 2025-11-26 | 최초 작성 | Claude |
