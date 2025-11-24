// 🎯 이 파일이 하는 일: 웹사이트의 메인 홈 페이지예요
// 📝 왜 필요한가요? 방문자가 처음 보는 페이지로, 제품을 소개하고 사용자를 유도해요
// 🔧 어떻게 작동하나요?
//    1. Header (헤더): 네비게이션 바를 보여줘요
//    2. Hero (히어로): 메인 배너와 CTA 버튼을 보여줘요
//    3. Features (기능): 주요 기능들을 카드로 보여줘요
//    4. CTA (행동 유도): 이메일 구독 폼을 보여줘요
//    5. Footer (푸터): 하단 정보와 링크를 보여줘요
// 💡 비유: 책의 표지부터 목차, 내용, 맺음말까지 모든 것이 있는 완성된 페이지예요!

// 📦 우리가 만든 컴포넌트들을 가져와요
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import Hero from "@/components/sections/hero"
import Features from "@/components/sections/features"
import CTA from "@/components/sections/cta"

export default function Home() {
  return (
    // 🏗️ 페이지 전체 구조
    // 💡 min-h-screen: 화면 전체 높이만큼 최소 높이를 보장해요
    // 💡 flex flex-col: 세로로 컴포넌트들을 배치해요
    <div className="min-h-screen flex flex-col">
      {/* 🔝 헤더 (네비게이션) */}
      {/* 💡 비유: 책의 제목과 목차가 있는 윗부분이에요 */}
      <Header />

      {/* 📄 메인 콘텐츠 영역 */}
      {/* 💡 flex-1: 남은 공간을 모두 차지해요 (헤더와 푸터 사이의 공간) */}
      <main className="flex-1">
        {/* 🌟 히어로 섹션 (메인 배너) */}
        {/* 💡 비유: 영화 포스터처럼, 첫인상을 결정하는 가장 중요한 부분이에요 */}
        <Hero />

        {/* ⚡ 기능 소개 섹션 */}
        {/* 💡 비유: 제품 카탈로그처럼, 무엇을 할 수 있는지 보여줘요 */}
        <Features />

        {/* 🎯 행동 유도 섹션 (이메일 구독) */}
        {/* 💡 비유: '지금 신청하세요!' 광고처럼, 사용자의 행동을 유도해요 */}
        <CTA />
      </main>

      {/* 🔽 푸터 (하단 정보) */}
      {/* 💡 비유: 책의 맺음말과 출판사 정보가 있는 마지막 부분이에요 */}
      <Footer />
    </div>
  )
}
