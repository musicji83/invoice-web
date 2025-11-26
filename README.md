# 견적서 웹 뷰어 (Invoice Web Viewer)

노션(Notion)에서 작성한 견적서를 웹에서 확인하고 PDF로 다운로드할 수 있는 서비스입니다.

## 프로젝트 개요

### 목표
- 노션 데이터베이스와 연동하여 견적서 데이터를 웹에서 조회
- 클라이언트가 웹 링크를 통해 견적서를 확인
- PDF 다운로드 기능 제공 (한글 폰트 지원)

### 사용자
- **관리자(Admin)**: 노션에서 견적서를 작성하는 사람
- **클라이언트(Client)**: 웹 링크로 견적서를 확인하는 고객

## 기술 스택

| 분류 | 기술 |
|------|------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript |
| **Styling** | TailwindCSS v4 + shadcn/ui |
| **State** | Zustand |
| **Forms** | react-hook-form + Zod |
| **Tables** | @tanstack/react-table |
| **Dates** | date-fns (한국어 로케일) |
| **Icons** | Lucide React |
| **Toast** | Sonner |
| **CMS** | Notion API (@notionhq/client) |

## 주요 기능 (MVP)

### P0 - 필수
- [ ] 견적서 조회 페이지 (`/invoice/[id]`)
- [ ] 노션 데이터베이스 연동
- [ ] PDF 다운로드 (한글 폰트 지원)
- [ ] 반응형 디자인 (모바일/데스크톱)

### P1 - 우선순위 높음
- [ ] 견적서 상태 표시 (대기/승인/거절)
- [ ] 클라이언트 승인/거절 기능
- [ ] 이메일 알림 연동

### P2 - 향후
- [ ] 견적서 목록 페이지
- [ ] 관리자 대시보드
- [ ] 견적서 템플릿 커스터마이징

## 시작하기

### 1. 의존성 설치
```bash
npm install
```

### 2. 환경 변수 설정
`.env.local` 파일을 생성하고 다음 변수를 설정:
```env
NOTION_API_KEY=secret_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
NOTION_DATABASE_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### 3. 노션 Integration 연결
1. [Notion Integrations](https://www.notion.so/my-integrations)에서 Integration 생성
2. 노션 데이터베이스에서 Integration 연결 권한 부여

### 4. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

## 프로젝트 구조

```
invoice-web/
├── app/
│   ├── page.tsx                    # 랜딩 페이지
│   ├── invoice/
│   │   └── [id]/
│   │       └── page.tsx            # 견적서 상세 조회
│   └── api/
│       └── invoice/
│           └── [id]/
│               └── route.ts        # 견적서 API
│
├── components/
│   ├── ui/                         # shadcn/ui 컴포넌트
│   ├── invoice/                    # 견적서 관련 컴포넌트
│   │   ├── invoice-header.tsx
│   │   ├── invoice-client-info.tsx
│   │   ├── invoice-items-table.tsx
│   │   ├── invoice-summary.tsx
│   │   └── invoice-pdf-button.tsx
│   └── layout/
│
├── lib/
│   ├── notion.ts                   # 노션 클라이언트 설정
│   ├── notion/
│   │   ├── extractors.ts           # 프로퍼티 추출 유틸리티
│   │   └── transformers.ts         # 데이터 변환 함수
│   ├── hooks/
│   └── utils/
│
└── types/
    └── quote.ts                    # TypeScript 타입 정의
```

## 스크립트

```bash
npm run dev      # 개발 서버 실행
npm run build    # 프로덕션 빌드
npm run start    # 프로덕션 서버 실행
npm run lint     # ESLint 실행
```

## 견적서 데이터 구조

```typescript
interface Quote {
  id: string;           // 노션 페이지 ID
  quoteNumber: string;  // 견적번호 (Q-2024-001)
  customer: {
    companyName: string;  // 회사명
    contactName: string;  // 담당자
    email?: string;
    phone?: string;
  };
  quoteDate: string;    // 견적일
  validUntil: string;   // 유효기간
  items: QuoteItem[];   // 품목 리스트
  subtotal: number;     // 공급가액
  tax: number;          // 부가세
  total: number;        // 총액
  status: string;       // 상태
  notes?: string;       // 비고
}
```

## 라이선스

MIT License

---

**최종 업데이트**: 2025-11-26
