// 🎯 이 파일이 하는 일: 제품의 주요 기능들을 보여주는 섹션이에요
// 📝 왜 필요한가요? 사용자에게 우리 제품이 무엇을 할 수 있는지 알려줘요
// 🔧 어떻게 작동하나요?
//    1. 섹션 제목과 설명을 보여줘요
//    2. 각 기능을 카드 형태로 보여줘요
//    3. 각 카드에는 아이콘, 제목, 설명이 있어요
//    4. 그리드 레이아웃으로 깔끔하게 정리돼요
// 💡 비유: 슈퍼마켓의 진열대처럼, 각 제품(기능)을 예쁘게 보여줘요!

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Zap, Shield, Palette, Code, Globe, Rocket } from "lucide-react"

export default function Features() {
  // 🎨 각 기능의 정보를 담은 배열이에요
  // 💡 비유: 메뉴판에 있는 요리 목록과 같아요!
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Built with performance in mind. Experience blazing fast load times and smooth interactions.",
      color: "text-yellow-500",
    },
    {
      icon: Shield,
      title: "Secure by Default",
      description: "Enterprise-grade security features built-in. Your data is always safe and protected.",
      color: "text-blue-500",
    },
    {
      icon: Palette,
      title: "Beautiful Design",
      description: "Carefully crafted UI components that look stunning on any device or screen size.",
      color: "text-purple-500",
    },
    {
      icon: Code,
      title: "Developer Friendly",
      description: "Clean, maintainable code with TypeScript support and comprehensive documentation.",
      color: "text-green-500",
    },
    {
      icon: Globe,
      title: "Global Scale",
      description: "Deploy worldwide with CDN support. Serve your users from the closest location.",
      color: "text-cyan-500",
    },
    {
      icon: Rocket,
      title: "Easy Deployment",
      description: "One-click deployment to your favorite platform. Go from code to production in minutes.",
      color: "text-orange-500",
    },
  ]

  return (
    // 🏗️ Features 섹션 전체 영역
    // 💡 id="features": URL에서 #features로 이동할 수 있어요
    <section id="features" className="py-20 md:py-32 bg-muted/50">
      {/* 📦 콘텐츠 컨테이너 */}
      <div className="container mx-auto px-4">
        {/* 🎯 섹션 헤더 (제목과 설명) */}
        <div className="max-w-2xl mx-auto text-center mb-16 space-y-4">
          {/* 🏷️ 섹션 라벨 */}
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider">
            Features
          </h2>
          {/* 📢 섹션 제목 */}
          <h3 className="text-3xl md:text-4xl font-bold tracking-tight">
            Everything you need to succeed
          </h3>
          {/* 📝 섹션 설명 */}
          <p className="text-lg text-muted-foreground">
            Powerful features designed to help you build amazing products faster than ever before.
          </p>
        </div>

        {/* 🎨 기능 카드 그리드 */}
        {/* 💡 비유: 바둑판처럼 카드들을 규칙적으로 배치해요! */}
        {/* 💡 grid-cols-1: 모바일에서는 1열 */}
        {/* 💡 md:grid-cols-2: 중간 화면에서는 2열 */}
        {/* 💡 lg:grid-cols-3: 큰 화면에서는 3열 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* 🔄 각 기능을 하나씩 반복해서 카드로 만들어요 */}
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              // 🎴 기능 카드
              // 💡 group: 마우스를 올리면 안의 요소들이 반응해요
              // 💡 hover:shadow-lg: 마우스를 올리면 그림자가 생겨요
              <Card
                key={index}
                className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/50"
              >
                <CardHeader>
                  {/* 🎨 아이콘 영역 */}
                  {/* 💡 비유: 각 방의 문패처럼, 어떤 기능인지 한눈에 알 수 있어요! */}
                  <div className="mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className={`h-6 w-6 ${feature.color}`} />
                    </div>
                  </div>
                  {/* 📢 카드 제목 */}
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  {/* 📝 카드 설명 */}
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
