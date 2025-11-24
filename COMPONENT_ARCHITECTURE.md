# 🏗️ 웹 스타터킷 컴포넌트 아키텍처

## 📋 목차
1. [Atomic Design 체계](#atomic-design-체계)
2. [우선순위 분류](#우선순위-분류)
3. [검증된 라이브러리](#검증된-라이브러리)
4. [컴포넌트 계층 구조](#컴포넌트-계층-구조)

---

## 🔬 Atomic Design 체계

### 1️⃣ Atoms (원자) - 가장 작은 단위
가장 기본적인 UI 요소들

**shadcn/ui 기반**
- Button - 버튼
- Input - 입력 필드
- Label - 라벨
- Checkbox - 체크박스
- Radio - 라디오 버튼
- Switch - 스위치
- Slider - 슬라이더
- Badge - 배지
- Avatar - 아바타
- Separator - 구분선
- Skeleton - 로딩 스켈레톤
- Progress - 진행 바
- Spinner - 로딩 스피너

### 2️⃣ Molecules (분자) - 원자의 조합
여러 원자가 결합된 단순한 UI 그룹

**Form Elements**
- FormField - 폼 필드 (Label + Input + Error)
- SearchBar - 검색바 (Input + Button)
- PasswordInput - 비밀번호 입력 (Input + Toggle)
- FileUpload - 파일 업로드

**Display**
- Card - 카드 (Title + Description + Content)
- Alert - 알림
- Toast - 토스트 알림
- Tooltip - 툴팁
- Popover - 팝오버

**Navigation**
- Breadcrumb - 빵 부스러기
- Pagination - 페이지네이션
- Tabs - 탭

### 3️⃣ Organisms (유기체) - 복잡한 UI 그룹
여러 분자와 원자가 결합된 복잡한 UI

**Layout**
- Header - 헤더 (Logo + Nav + Actions)
- Footer - 푸터
- Sidebar - 사이드바
- NavigationMenu - 네비게이션 메뉴

**Forms**
- LoginForm - 로그인 폼
- SignupForm - 회원가입 폼
- ContactForm - 문의 폼
- SearchForm - 검색 폼

**Data Display**
- DataTable - 데이터 테이블
- UserProfile - 사용자 프로필
- ProductCard - 제품 카드
- CommentList - 댓글 목록

**Interactive**
- Modal/Dialog - 모달 대화상자
- DropdownMenu - 드롭다운 메뉴
- CommandPalette - 커맨드 팔레트
- Calendar - 캘린더
- DatePicker - 날짜 선택기

### 4️⃣ Templates (템플릿) - 페이지 구조
페이지의 레이아웃 구조

- DashboardTemplate - 대시보드 레이아웃
- AuthTemplate - 인증 페이지 레이아웃
- LandingTemplate - 랜딩 페이지 레이아웃
- BlogTemplate - 블로그 레이아웃
- DocsTemplate - 문서 레이아웃

### 5️⃣ Pages (페이지) - 실제 페이지
템플릿에 실제 데이터가 결합된 페이지

---

## 🎯 우선순위 분류

### P0 - 필수 (모든 웹 필요)
**Core UI**
- ✅ Button
- ✅ Input
- ✅ Card
- ✅ Badge
- ✅ Separator

**Layout**
- ✅ Header
- ✅ Footer
- Container
- Grid/Flex helpers

**Forms**
- Label
- Textarea
- Select
- Form validation

**Feedback**
- Alert
- Toast
- Loading states

### P1 - 높음 (대부분 웹 사용)
**Navigation**
- Breadcrumb
- Pagination
- Tabs
- DropdownMenu

**Data Display**
- Table
- Dialog/Modal
- Tooltip
- Popover
- Avatar
- Skeleton

**Forms Advanced**
- Checkbox
- Radio
- Switch
- DatePicker
- Combobox/Autocomplete

### P2 - 중간 (특정 타입 웹)
**Rich Components**
- Calendar
- Command
- DataTable (with sorting/filtering)
- Charts
- Sheet/Drawer
- Accordion
- Collapsible

**Advanced Forms**
- Slider
- Toggle
- File upload
- Rich text editor

### P3 - 낮음 (선택적)
**Specialized**
- Carousel
- Hover Card
- Context Menu
- Menubar
- Navigation Menu (mega menu)
- Scroll Area
- Resizable panels

---

## 📦 검증된 라이브러리

### 🎯 필수 라이브러리 (P0)

#### 폼 관리
```bash
npm install react-hook-form zod @hookform/resolvers
```
- **react-hook-form** - 폼 상태 관리 (50k+ stars)
- **zod** - 스키마 검증 (30k+ stars)
- **@hookform/resolvers** - react-hook-form과 zod 연결

#### 날짜 처리
```bash
npm install date-fns
```
- **date-fns** - 날짜 유틸리티 (33k+ stars)
- Moment.js보다 가볍고 tree-shakeable

#### 유틸리티
```bash
npm install clsx tailwind-merge
```
- **clsx** - 클래스 이름 조건부 결합
- **tailwind-merge** - Tailwind 클래스 충돌 해결

### 🚀 권장 라이브러리 (P1)

#### 상태 관리
```bash
npm install zustand
```
- **zustand** - 가벼운 상태 관리 (44k+ stars)
- Redux보다 간단하고 boilerplate 적음

#### 애니메이션
```bash
npm install framer-motion
```
- **framer-motion** - 선언적 애니메이션 (22k+ stars)
- 부드럽고 자연스러운 애니메이션

#### 테이블
```bash
npm install @tanstack/react-table
```
- **@tanstack/react-table** - 강력한 테이블 (24k+ stars)
- 정렬, 필터링, 페이지네이션 내장

#### 아이콘
```bash
npm install lucide-react
```
- ✅ **lucide-react** - 이미 설치됨 (8k+ stars)
- 깔끔하고 일관된 아이콘 세트

### 📊 특수 목적 라이브러리 (P2)

#### 차트
```bash
npm install recharts
```
- **recharts** - React 차트 라이브러리 (23k+ stars)
- 선언적이고 사용하기 쉬움

#### 드래그 앤 드롭
```bash
npm install @dnd-kit/core @dnd-kit/sortable
```
- **@dnd-kit** - 접근성 좋은 드래그 앤 드롭 (11k+ stars)

#### 이미지
```bash
npm install react-image-crop
```
- **react-image-crop** - 이미지 자르기 (3.5k+ stars)

#### 에디터
```bash
npm install @tiptap/react @tiptap/starter-kit
```
- **tiptap** - 리치 텍스트 에디터 (24k+ stars)
- Notion 스타일 에디터 구현 가능

---

## 🏗️ 컴포넌트 계층 구조

### 📁 디렉토리 구조

```
components/
├── ui/                          # Atoms (shadcn/ui)
│   ├── button.tsx
│   ├── input.tsx
│   ├── card.tsx
│   ├── badge.tsx
│   └── ...
│
├── forms/                       # Molecules (Form Elements)
│   ├── form-field.tsx
│   ├── search-bar.tsx
│   ├── password-input.tsx
│   └── file-upload.tsx
│
├── layout/                      # Organisms (Layout)
│   ├── header.tsx
│   ├── footer.tsx
│   ├── sidebar.tsx
│   ├── container.tsx
│   └── navigation-menu.tsx
│
├── sections/                    # Organisms (Page Sections)
│   ├── hero.tsx
│   ├── features.tsx
│   ├── cta.tsx
│   └── testimonials.tsx
│
├── data-display/               # Organisms (Data Display)
│   ├── data-table.tsx
│   ├── user-profile.tsx
│   ├── product-card.tsx
│   └── stat-card.tsx
│
├── interactive/                # Organisms (Interactive)
│   ├── modal.tsx
│   ├── command-palette.tsx
│   ├── calendar.tsx
│   └── date-picker.tsx
│
└── templates/                  # Templates
    ├── dashboard-layout.tsx
    ├── auth-layout.tsx
    ├── landing-layout.tsx
    └── docs-layout.tsx

lib/
├── utils/                      # Utility Functions
│   ├── cn.ts                  # className utility
│   ├── format.ts              # formatting utilities
│   └── validation.ts          # validation helpers
│
├── hooks/                      # Custom Hooks
│   ├── use-toast.ts
│   ├── use-media-query.ts
│   ├── use-local-storage.ts
│   └── use-debounce.ts
│
└── config/                     # Configuration
    ├── site.ts                # Site metadata
    └── navigation.ts          # Navigation config
```

---

## 🎨 설계 원칙

### 1. Composition over Inheritance
컴포넌트를 조합하여 사용

```tsx
// ✅ Good - 조합
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>

// ❌ Bad - 상속
<Card title="Title" content="Content" />
```

### 2. Single Responsibility
각 컴포넌트는 하나의 책임만

```tsx
// ✅ Good - 단일 책임
<Button>Submit</Button>
<LoadingSpinner />

// ❌ Bad - 여러 책임
<Button loading={true}>Submit</Button>
```

### 3. Props Drilling 방지
Context나 상태 관리 라이브러리 사용

```tsx
// ✅ Good - Context 사용
const { user } = useAuth()

// ❌ Bad - Props drilling
<Component user={user} /> // 5단계 깊이로 전달
```

### 4. Accessibility First
접근성을 항상 고려

```tsx
// ✅ Good - 접근성 고려
<button aria-label="Close modal" onClick={onClose}>
  <X />
</button>

// ❌ Bad - 접근성 무시
<div onClick={onClose}>
  <X />
</div>
```

### 5. Performance Optimization
필요한 곳에만 최적화

```tsx
// ✅ Good - 필요한 곳에만
const MemoizedComponent = memo(ExpensiveComponent)

// ❌ Bad - 과도한 최적화
const MemoizedButton = memo(Button) // 단순 컴포넌트
```

---

## 📊 우선순위별 개발 로드맵

### Phase 1: Foundation (P0) - 1-2일
- [x] Core UI components (Button, Input, Card, Badge, Separator)
- [x] Basic Layout (Header, Footer)
- [x] Basic Sections (Hero, Features, CTA)
- [ ] Form system setup (react-hook-form + zod)
- [ ] Toast/Alert system
- [ ] Loading states

### Phase 2: Enhancement (P1) - 2-3일
- [ ] Navigation components (Breadcrumb, Tabs, DropdownMenu)
- [ ] Data display (Table, Dialog, Tooltip, Avatar)
- [ ] Advanced forms (Checkbox, Radio, Switch, Select)
- [ ] Pagination
- [ ] Skeleton loaders

### Phase 3: Rich Features (P2) - 3-5일
- [ ] Calendar & DatePicker
- [ ] DataTable with features
- [ ] Charts integration
- [ ] Command palette
- [ ] File upload
- [ ] Accordion/Collapsible

### Phase 4: Specialized (P3) - 선택적
- [ ] Carousel
- [ ] Rich text editor
- [ ] Advanced animations
- [ ] Drag & drop
- [ ] Context Menu

---

## 🎯 다음 단계

1. **P0 컴포넌트 설치 및 구성** ✅ 부분 완료
2. **검증된 라이브러리 설치**
3. **폼 시스템 구축**
4. **유틸리티 함수 및 훅 개발**
5. **컴포넌트 사용 예시 페이지**
6. **종합 문서화**

---

**작성일**: 2025-11-24
**버전**: 2.0.0
