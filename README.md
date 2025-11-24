# 🚀 모던 Next.js 웹 스타터킷 v2.0

포괄적이고 프로덕션 레디(Production-Ready)한 Next.js 스타터킷입니다. Atomic Design 원칙과 검증된 라이브러리를 기반으로 제작되었습니다.

## ✨ 주요 기능

### 🏗️ 기술 스택
- ⚡ **Next.js 16** - 최신 React 프레임워크 with App Router
- 📘 **TypeScript** - 완벽한 타입 안정성
- 🎨 **TailwindCSS v4** - 최신 유틸리티 우선 CSS
- 🧩 **ShadcnUI** - 30+ 프로덕션 레디 컴포넌트
- 🎭 **Lucide Icons** - 1000+ 일관된 아이콘

### 📦 검증된 라이브러리
- 📋 **react-hook-form + zod** - 강력한 폼 검증 시스템
- 📅 **date-fns** - 현대적인 날짜 처리
- 🗄️ **zustand** - 간단한 상태 관리
- 📊 **@tanstack/react-table** - 강력한 테이블 기능
- 🔔 **sonner** - 아름다운 토스트 알림

### 🎯 핵심 기능
- 📱 **완전한 반응형** - 모바일/태블릿/데스크톱
- 🌈 **다크모드 지원** - 라이트/다크 테마
- ⚙️ **초보자 친화적** - 모든 코드에 자세한 한글 주석
- 🏗️ **Atomic Design** - 체계적인 컴포넌트 구조
- 🔧 **커스텀 훅** - 재사용 가능한 로직
- 🎨 **유틸리티 함수** - 날짜, 숫자, 텍스트 포맷팅

## 📂 프로젝트 구조

\`\`\`
claude-nextjs-starters/
├── app/
│   ├── page.tsx                # 홈 (랜딩 페이지)
│   ├── components/page.tsx     # 컴포넌트 쇼케이스
│   ├── layout.tsx              # 루트 레이아웃
│   └── globals.css             # 전역 스타일
│
├── components/
│   ├── ui/                     # 🔬 Atoms (shadcn/ui)
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── alert.tsx
│   │   ├── dialog.tsx
│   │   ├── tabs.tsx
│   │   ├── table.tsx
│   │   ├── form.tsx
│   │   └── ... (30+ components)
│   │
│   ├── forms/                  # 🧪 Molecules (Form Elements)
│   │   └── login-form.tsx
│   │
│   ├── layout/                 # 🦠 Organisms (Layout)
│   │   ├── header.tsx
│   │   └── footer.tsx
│   │
│   └── sections/               # 🦠 Organisms (Page Sections)
│       ├── hero.tsx
│       ├── features.tsx
│       └── cta.tsx
│
├── lib/
│   ├── utils/                  # Utility Functions
│   │   ├── cn.ts              # className utility
│   │   └── format.ts          # 날짜/숫자/텍스트 포맷팅
│   │
│   ├── hooks/                  # Custom Hooks
│   │   ├── use-media-query.ts # 반응형 감지
│   │   ├── use-local-storage.ts # 로컬 스토리지
│   │   └── use-debounce.ts    # 디바운스
│   │
│   └── schemas/                # Zod Validation Schemas
│       └── auth.ts             # 인증 폼 스키마
│
├── public/                     # 정적 파일
│
└── 문서/
    ├── README.md                      # 이 파일
    ├── COMPONENT_ARCHITECTURE.md      # 아키텍처 문서
    └── COMPONENTS.md                  # 컴포넌트 가이드
\`\`\`

## 🚀 빠른 시작

### 1️⃣ 의존성 설치
\`\`\`bash
npm install
\`\`\`

### 2️⃣ 개발 서버 실행
\`\`\`bash
npm run dev
\`\`\`

### 3️⃣ 브라우저에서 열기
- **랜딩 페이지**: [http://localhost:3000](http://localhost:3000)
- **컴포넌트 쇼케이스**: [http://localhost:3000/components](http://localhost:3000/components)

## 📦 설치된 컴포넌트 (shadcn/ui)

### ✅ P0 - 필수 (모든 웹 필요)
- Button, Input, Label, Textarea, Select
- Card, Badge, Separator
- Alert, Toast (Sonner)
- Form (react-hook-form integration)

### ✅ P1 - 높음 (대부분 웹 사용)
- Breadcrumb, Tabs, DropdownMenu
- Table, Dialog, Tooltip, Popover
- Avatar, Skeleton
- Checkbox, RadioGroup, Switch

### 🔜 P2 - 중간 (추가 가능)
- Calendar, DatePicker
- DataTable (advanced)
- Command, Sheet, Accordion
- Slider, Toggle

## 🎨 컴포넌트 사용 예시

### 폼 처리 (react-hook-form + zod)

\`\`\`tsx
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { loginSchema, type LoginFormValues } from "@/lib/schemas/auth"

function LoginPage() {
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    }
  })

  const onSubmit = async (values: LoginFormValues) => {
    // 검증된 데이터로 로그인 처리
    console.log(values)
  }

  return <LoginForm onSubmit={onSubmit} />
}
\`\`\`

### 커스텀 훅 사용

\`\`\`tsx
import { useMediaQuery, useLocalStorage, useDebounce } from "@/lib/hooks"

function MyComponent() {
  // 반응형 감지
  const isMobile = useMediaQuery("(max-width: 768px)")

  // 로컬 스토리지와 동기화
  const [theme, setTheme] = useLocalStorage("theme", "light")

  // 검색어 디바운스
  const [search, setSearch] = useState("")
  const debouncedSearch = useDebounce(search, 500)

  useEffect(() => {
    // 500ms 후에만 실행
    fetchResults(debouncedSearch)
  }, [debouncedSearch])
}
\`\`\`

### 유틸리티 함수 사용

\`\`\`tsx
import { formatDate, formatNumber, formatCurrency } from "@/lib/utils/format"

// 날짜 포맷팅
formatDate(new Date()) // "2025-11-24"
formatDate(new Date(), "PPP") // "2025년 11월 24일"

// 숫자 포맷팅
formatNumber(1234567) // "1,234,567"
formatCurrency(1234567) // "₩1,234,567"
formatCompactNumber(1234567) // "123만"

// 상대 시간
formatRelativeTime(new Date(Date.now() - 3600000)) // "약 1시간 전"
\`\`\`

## 🎨 커스터마이징 가이드

### 색상 테마 변경
\`app/globals.css\`에서 CSS 변수 수정:
\`\`\`css
:root {
  --primary: 250 100% 60%;
  --secondary: 200 100% 60%;
  /* ... */
}
\`\`\`

### 새 컴포넌트 추가
\`\`\`bash
npx shadcn@latest add calendar date-picker command
\`\`\`

### 새 유틸리티 라이브러리 추가
\`\`\`bash
npm install framer-motion recharts
\`\`\`

## 📚 문서

- **[COMPONENT_ARCHITECTURE.md](./COMPONENT_ARCHITECTURE.md)** - Atomic Design 아키텍처, 우선순위, 검증된 라이브러리
- **[COMPONENTS.md](./COMPONENTS.md)** - 전체 컴포넌트 목록 및 사용 가이드 (작성 예정)
- **컴포넌트 쇼케이스**: `/components` 페이지에서 모든 컴포넌트 확인

## 🌟 다음 단계

### 추가 기능 개발
- [ ] 회원가입 폼 (signupSchema 활용)
- [ ] 프로필 페이지
- [ ] 대시보드 레이아웃
- [ ] 데이터 테이블 (정렬/필터/페이지네이션)
- [ ] 차트 통합 (recharts)

### 서비스 통합
- [ ] 인증 (NextAuth.js, Clerk)
- [ ] 데이터베이스 (Prisma, Supabase)
- [ ] 이메일 (SendGrid, Resend)
- [ ] Analytics (Google Analytics, Vercel Analytics)
- [ ] 블로그 (MDX, Contentlayer)

## 🎓 학습 자료

### 공식 문서
- [Next.js Documentation](https://nextjs.org/docs)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [ShadcnUI Documentation](https://ui.shadcn.com/)
- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev/)

### 추천 리소스
- [Atomic Design Methodology](https://atomicdesign.bradfrost.com/)
- [Lucide Icons](https://lucide.dev/)
- [date-fns](https://date-fns.org/)

## 💡 개발 팁

### 코드 주석 읽기
모든 파일에는 다음과 같은 주석이 포함되어 있어요:
- 🎯 **이 파일이 하는 일**: 파일의 목적
- 📝 **왜 필요한가요?**: 필요한 이유
- 🔧 **어떻게 작동하나요?**: 작동 원리
- 💡 **비유**: 이해를 돕는 실생활 비유

### 점진적 개발
1. 작은 기능부터 시작
2. 한 번에 한 섹션씩 커스터마이징
3. 자주 테스트하고 확인
4. 주석을 참고하며 학습

## 📄 라이선스

MIT License - 자유롭게 사용하세요!

---

**제작**: Claude Code 💙
**버전**: 2.0.0 (Ultra Think Edition)
**최종 업데이트**: 2025-11-24
**기여**: 이슈와 PR 환영합니다!
