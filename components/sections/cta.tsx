// 🎯 이 파일이 하는 일: 사용자에게 행동을 유도하는 CTA(Call-to-Action) 섹션이에요
// 📝 왜 필요한가요? 방문자를 실제 사용자로 전환시키는 가장 중요한 섹션이에요
// 🔧 어떻게 작동하나요?
//    1. 강력한 메시지를 보여줘요
//    2. 이메일 입력 폼을 제공해요
//    3. Subscribe 버튼을 보여줘요
//    4. 아름다운 배경 효과가 있어요
// 💡 비유: 가게 입구의 '지금 들어오세요!' 간판처럼, 사용자의 행동을 유도해요!

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight } from "lucide-react"

export default function CTA() {
  // 📧 이메일 입력 값을 저장하는 상태예요
  // 💡 비유: 메모장에 적힌 내용처럼, 사용자가 입력한 이메일을 기억해요
  const [email, setEmail] = useState("")

  // 🎯 폼 제출 처리 함수
  // 💡 비유: 편지를 우체통에 넣는 것처럼, 이메일을 전송해요
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault() // 💡 페이지가 새로고침되는 것을 막아요
    console.log("Submitted email:", email) // 💡 개발자 도구에서 확인할 수 있어요
    // 여기에 실제 이메일 전송 로직을 추가하면 돼요!
    alert(`Thank you for subscribing with ${email}!`) // 💡 구독 감사 메시지를 보여줘요
    setEmail("") // 💡 입력 필드를 비워줘요
  }

  return (
    // 🏗️ CTA 섹션 전체 영역
    // 💡 relative: 배경 요소들을 자유롭게 배치할 수 있어요
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* 🌈 배경 그라디언트 장식 */}
      {/* 💡 비유: 무대 조명처럼, 섹션을 돋보이게 만들어줘요! */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10" />

      {/* 📦 콘텐츠 컨테이너 */}
      <div className="container mx-auto px-4">
        {/* 🎯 중앙 정렬된 콘텐츠 영역 */}
        <div className="max-w-3xl mx-auto text-center space-y-8">
          {/* 📢 CTA 헤드라인 */}
          {/* 💡 비유: 광고판의 큰 문구처럼, 사람들의 시선을 끌어요! */}
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              Ready to get started?
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground">
              Join thousands of satisfied users and start building amazing products today.
            </p>
          </div>

          {/* 📧 이메일 구독 폼 */}
          {/* 💡 비유: 뉴스레터 신청서처럼, 이메일을 수집해요! */}
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            {/* 💡 flex: 입력 필드와 버튼을 나란히 배치해요 */}
            <div className="flex flex-col sm:flex-row gap-3">
              {/* ✉️ 이메일 입력 필드 */}
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)} // 💡 타이핑할 때마다 값을 업데이트해요
                required // 💡 필수 입력 항목이에요
                className="flex-1 h-12 text-base"
              />
              {/* 🚀 Subscribe 버튼 */}
              <Button type="submit" size="lg" className="gap-2 group h-12">
                Subscribe
                {/* 🎨 화살표 아이콘 (호버하면 오른쪽으로 이동해요) */}
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            {/* 🔒 개인정보 안내 텍스트 */}
            {/* 💡 비유: 계약서의 작은 글씨처럼, 중요한 정보를 알려줘요 */}
            <p className="text-xs text-muted-foreground mt-3">
              We care about your data. Read our{" "}
              <a href="#privacy" className="underline hover:text-foreground transition-colors">
                privacy policy
              </a>
              .
            </p>
          </form>

          {/* ⭐ 신뢰 배지/통계 */}
          {/* 💡 비유: 상점의 '믿을 수 있는 인증 마크'처럼, 신뢰를 줘요! */}
          <div className="pt-8">
            <p className="text-sm text-muted-foreground mb-4">
              Trusted by leading companies worldwide
            </p>
            {/* 🏢 회사 로고 영역 (실제 로고 이미지로 교체할 수 있어요) */}
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-50">
              {/* 💡 여기에 실제 회사 로고를 추가하면 더 좋아요! */}
              <div className="text-2xl font-bold">Company A</div>
              <div className="text-2xl font-bold">Company B</div>
              <div className="text-2xl font-bold">Company C</div>
              <div className="text-2xl font-bold">Company D</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
