// 🎯 이 파일이 하는 일: 랜딩 페이지의 메인 히어로(영웅) 섹션이에요
// 📝 왜 필요한가요? 방문자에게 첫인상을 주고 행동을 유도하는 가장 중요한 섹션이에요
// 🔧 어떻게 작동하나요?
//    1. 임팩트 있는 헤드라인을 보여줘요
//    2. 설명 텍스트를 보여줘요
//    3. 2개의 CTA 버튼을 보여줘요 (주요 버튼 + 보조 버튼)
//    4. 아름다운 그라디언트 배경을 보여줘요
// 💡 비유: 영화 포스터처럼, 사람들의 관심을 끌고 무엇에 관한 것인지 알려줘요!

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Play } from "lucide-react"

export default function Hero() {
  return (
    // 🏗️ 히어로 섹션 전체 영역
    // 💡 relative: 안에 있는 요소들을 자유롭게 배치할 수 있어요
    // 💡 overflow-hidden: 넘치는 부분은 숨겨져요
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* 🌈 배경 그라디언트 장식 요소들 */}
      {/* 💡 비유: 캔버스에 물감을 흩뿌려서 예쁜 배경을 만드는 것과 같아요! */}
      <div className="absolute inset-0 -z-10">
        {/* 💜 보라색 그라디언트 원 (왼쪽 위) */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
        {/* 💙 파란색 그라디언트 원 (오른쪽 아래) */}
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      </div>

      {/* 📦 콘텐츠 컨테이너 */}
      <div className="container mx-auto px-4">
        {/* 🎯 중앙 정렬된 콘텐츠 영역 */}
        {/* 💡 max-w-4xl: 최대 너비를 제한해서 너무 넓어지지 않게 해요 */}
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* 🏷️ 새로운 기능 배지 */}
          {/* 💡 animate-in: 페이지가 로드될 때 부드럽게 나타나요 */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <Badge variant="secondary" className="px-4 py-1.5">
              ✨ New: Introducing our latest features
            </Badge>
          </div>

          {/* 📢 메인 헤드라인 */}
          {/* 💡 비유: 신문의 1면 제목처럼, 가장 중요한 메시지예요! */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-100 space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              {/* 🎨 그라디언트 텍스트 (보라색 → 분홍색) */}
              Build Amazing{" "}
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Products
              </span>
              <br />
              That Users Love
            </h1>
            {/* 📝 서브 헤드라인 (설명 텍스트) */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Create stunning web applications with our modern stack. Fast, reliable, and beautiful by default.
            </p>
          </div>

          {/* 🎯 CTA 버튼 그룹 */}
          {/* 💡 비유: 영화관 입구의 '표 구매' 버튼처럼, 사용자가 다음 행동을 할 수 있게 해줘요! */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200 flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* 🚀 주요 CTA 버튼 (가장 중요한 버튼) */}
            <Button size="lg" className="gap-2 group">
              Get Started
              {/* 🎨 화살표 아이콘 (호버하면 오른쪽으로 이동해요) */}
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            {/* 📺 보조 CTA 버튼 (데모 영상 보기) */}
            <Button size="lg" variant="outline" className="gap-2">
              <Play className="h-4 w-4" />
              Watch Demo
            </Button>
          </div>

          {/* 📊 신뢰 지표 (사용자 수, 평점 등) */}
          {/* 💡 비유: 레스토랑 앞의 '별점 4.5' 표시처럼, 신뢰를 줘요! */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300 pt-8">
            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground">10,000+</span>
                <span>Active Users</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-border" />
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground">4.9/5</span>
                <span>Rating</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-border" />
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground">99.9%</span>
                <span>Uptime</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
