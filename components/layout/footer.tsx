// 🎯 이 파일이 하는 일: 웹사이트 하단의 푸터(바닥글) 컴포넌트예요
// 📝 왜 필요한가요? 저작권 정보, 소셜 미디어 링크, 추가 정보 링크를 보여줘요
// 🔧 어떻게 작동하나요?
//    1. 회사 정보를 보여줘요
//    2. 유용한 링크들을 보여줘요
//    3. 소셜 미디어 아이콘들을 보여줘요
//    4. 저작권 정보를 보여줘요
// 💡 비유: 책의 마지막 페이지처럼, 추가 정보와 출판사 정보가 있는 곳이에요!

import Link from "next/link"
import { Separator } from "@/components/ui/separator"
import { Github, Twitter, Linkedin, Mail } from "lucide-react"

export default function Footer() {
  // 📅 현재 연도를 자동으로 가져와요
  // 💡 비유: 달력에서 올해 년도를 확인하는 것과 같아요
  const currentYear = new Date().getFullYear()

  // 🔗 제품 관련 링크들이에요
  const productLinks = [
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "FAQ", href: "#faq" },
  ]

  // 🏢 회사 정보 링크들이에요
  const companyLinks = [
    { name: "About", href: "#about" },
    { name: "Blog", href: "#blog" },
    { name: "Careers", href: "#careers" },
  ]

  // ⚖️ 법률 관련 링크들이에요
  const legalLinks = [
    { name: "Privacy", href: "#privacy" },
    { name: "Terms", href: "#terms" },
    { name: "Contact", href: "#contact" },
  ]

  // 📱 소셜 미디어 링크들이에요
  const socialLinks = [
    { name: "GitHub", icon: Github, href: "https://github.com" },
    { name: "Twitter", icon: Twitter, href: "https://twitter.com" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com" },
    { name: "Email", icon: Mail, href: "mailto:hello@example.com" },
  ]

  return (
    // 🏗️ 푸터 전체를 감싸는 영역이에요
    // 💡 border-t: 위쪽에 선을 그어서 본문과 구분해요
    <footer className="border-t bg-background">
      {/* 🎨 푸터 메인 콘텐츠 영역 */}
      <div className="container mx-auto px-4 py-12">
        {/* 📱 그리드 레이아웃으로 링크들을 배치해요 */}
        {/* 💡 grid-cols-1: 모바일에서는 1열 */}
        {/* 💡 md:grid-cols-4: 중간 화면부터는 4열 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* 🏷️ 브랜드 및 설명 섹션 */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg">YourLogo</h3>
            <p className="text-sm text-muted-foreground">
              Building amazing products that make a difference.
            </p>
            {/* 📱 소셜 미디어 아이콘들 */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    aria-label={social.name}
                  >
                    {/* 💡 h-5 w-5: 아이콘 크기를 20px로 설정해요 */}
                    <Icon className="h-5 w-5" />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* 📦 제품 링크 섹션 */}
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 🏢 회사 링크 섹션 */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ⚖️ 법률 링크 섹션 */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 📏 구분선 (위 내용과 저작권 정보를 나눠요) */}
        <Separator className="my-8" />

        {/* 📄 저작권 정보 */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* 💡 현재 연도를 자동으로 표시해요 */}
          <p className="text-sm text-muted-foreground">
            © {currentYear} YourLogo. All rights reserved.
          </p>
          {/* 🌍 언어/지역 선택 (선택사항) */}
          <p className="text-sm text-muted-foreground">
            Made with ❤️ by our team
          </p>
        </div>
      </div>
    </footer>
  )
}
