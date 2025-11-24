// 🎯 이 파일이 하는 일: 웹사이트 상단의 헤더(네비게이션) 컴포넌트예요
// 📝 왜 필요한가요? 사용자가 페이지를 이동하고 주요 버튼을 클릭할 수 있게 해줘요
// 🔧 어떻게 작동하나요?
//    1. 로고를 보여줘요
//    2. 메뉴 링크들을 보여줘요 (Home, Features, Pricing, Contact)
//    3. CTA 버튼을 보여줘요 (Get Started)
//    4. 모바일에서는 햄버거 메뉴로 바뀌어요
// 💡 비유: 책의 목차처럼, 원하는 곳으로 빠르게 이동할 수 있게 도와줘요!

"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export default function Header() {
  // 📱 모바일 메뉴가 열려있는지 확인하는 상태예요
  // 💡 비유: 서랍이 열려있는지 닫혀있는지 기억하는 것과 같아요
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // 🔗 네비게이션 메뉴 항목들이에요
  // 💡 비유: 책의 각 장(chapter) 제목들이라고 생각하면 돼요
  const navItems = [
    { name: "Home", href: "/" },
    { name: "Components", href: "/components" },
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "Contact", href: "#contact" },
  ]

  return (
    // 🏗️ 헤더 전체를 감싸는 영역이에요
    // 💡 sticky: 스크롤해도 항상 위에 붙어있어요
    // 💡 z-50: 다른 요소들 위에 표시돼요 (숫자가 클수록 위에 있어요)
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {/* 🎨 내용을 가운데 정렬하고 좌우 여백을 주는 컨테이너예요 */}
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* 🏷️ 로고 영역이에요 */}
        <Link href="/" className="flex items-center space-x-2">
          {/* 💡 font-bold: 굵은 글씨, text-xl: 큰 글씨 */}
          <span className="font-bold text-xl">YourLogo</span>
        </Link>

        {/* 💻 데스크톱 네비게이션 메뉴 (큰 화면에서만 보여요) */}
        {/* 💡 hidden: 기본적으로 숨김, md:flex: 중간 크기 화면부터 보여줘요 */}
        <nav className="hidden md:flex items-center space-x-6">
          {/* 🔄 메뉴 항목들을 하나씩 반복해서 보여줘요 */}
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* 🎯 CTA 버튼 영역 (데스크톱) */}
        <div className="hidden md:flex items-center space-x-4">
          <Button variant="ghost">Sign In</Button>
          <Button>Get Started</Button>
        </div>

        {/* 📱 모바일 햄버거 메뉴 버튼 (작은 화면에서만 보여요) */}
        {/* 💡 md:hidden: 중간 크기 화면부터는 숨겨져요 */}
        <button
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {/* 🔄 메뉴가 열려있으면 X 아이콘, 닫혀있으면 Menu 아이콘을 보여줘요 */}
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* 📱 모바일 메뉴 (열렸을 때만 보여요) */}
      {/* 💡 비유: 서랍이 열렸을 때만 안에 있는 물건들이 보이는 것과 같아요 */}
      {isMenuOpen && (
        <div className="md:hidden border-t">
          {/* 🎨 모바일 메뉴 컨테이너 */}
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            {/* 🔗 모바일 메뉴 항목들 */}
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium transition-colors hover:text-primary"
                onClick={() => setIsMenuOpen(false)} // 💡 메뉴 클릭하면 자동으로 닫혀요
              >
                {item.name}
              </Link>
            ))}
            {/* 🎯 모바일 CTA 버튼들 */}
            <div className="flex flex-col space-y-2 pt-4 border-t">
              <Button variant="ghost" className="w-full">
                Sign In
              </Button>
              <Button className="w-full">Get Started</Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
