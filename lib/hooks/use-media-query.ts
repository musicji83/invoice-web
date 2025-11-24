// 🎯 이 파일이 하는 일: 화면 크기에 따라 반응형 동작을 구현하는 훅이에요
// 📝 왜 필요한가요? 모바일, 태블릿, 데스크톱에서 다른 UI를 보여줄 때 사용해요
// 🔧 어떻게 작동하나요?
//    1. 미디어 쿼리 문자열을 받아요
//    2. 현재 화면이 그 조건에 맞는지 확인해요
//    3. 화면 크기가 변하면 자동으로 업데이트돼요
// 💡 비유: 창문 크기를 항상 감시하는 경비원처럼, 화면 크기 변화를 감지해요!

"use client"

import { useEffect, useState } from "react"

/**
 * 📱 미디어 쿼리 상태를 추적하는 훅
 *
 * @param query - 미디어 쿼리 문자열 (예: "(min-width: 768px)")
 * @returns 미디어 쿼리가 일치하면 true, 아니면 false
 *
 * @example
 * // 화면이 768px 이상일 때 true
 * const isDesktop = useMediaQuery("(min-width: 768px)")
 *
 * @example
 * // 컴포넌트에서 사용
 * function MyComponent() {
 *   const isMobile = useMediaQuery("(max-width: 767px)")
 *   const isTablet = useMediaQuery("(min-width: 768px) and (max-width: 1023px)")
 *   const isDesktop = useMediaQuery("(min-width: 1024px)")
 *
 *   return (
 *     <div>
 *       {isMobile && <MobileView />}
 *       {isTablet && <TabletView />}
 *       {isDesktop && <DesktopView />}
 *     </div>
 *   )
 * }
 */
export function useMediaQuery(query: string): boolean {
  // 💡 초기 상태는 false로 설정 (SSR 호환성)
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    // 💡 브라우저 환경인지 확인 (window 객체가 있는지)
    if (typeof window === "undefined") return

    // 💡 미디어 쿼리 객체 생성
    const media = window.matchMedia(query)

    // 💡 현재 상태 업데이트
    setMatches(media.matches)

    // 💡 상태 변경 감지 함수
    // 비유: 경비원이 창문 크기 변화를 감지하는 것과 같아요
    const listener = (event: MediaQueryListEvent) => {
      setMatches(event.matches)
    }

    // 💡 이벤트 리스너 등록
    // addEventListener를 지원하는 브라우저
    if (media.addEventListener) {
      media.addEventListener("change", listener)
    } else {
      // 💡 구형 브라우저 지원 (deprecated)
      media.addListener(listener)
    }

    // 💡 클린업 함수: 컴포넌트가 언마운트될 때 리스너 제거
    return () => {
      if (media.removeEventListener) {
        media.removeEventListener("change", listener)
      } else {
        media.removeListener(listener)
      }
    }
  }, [query]) // query가 변경되면 다시 실행

  return matches
}

/**
 * 📏 자주 사용하는 브레이크포인트 훅들
 * 💡 미리 정의된 미디어 쿼리를 사용하여 편리하게 사용할 수 있어요
 */

/**
 * 모바일 화면인지 확인 (< 768px)
 */
export function useIsMobile(): boolean {
  return useMediaQuery("(max-width: 767px)")
}

/**
 * 태블릿 화면인지 확인 (768px ~ 1023px)
 */
export function useIsTablet(): boolean {
  return useMediaQuery("(min-width: 768px) and (max-width: 1023px)")
}

/**
 * 데스크톱 화면인지 확인 (>= 1024px)
 */
export function useIsDesktop(): boolean {
  return useMediaQuery("(min-width: 1024px)")
}

/**
 * 작은 화면인지 확인 (< 640px) - Tailwind 'sm' 브레이크포인트
 */
export function useIsSmallScreen(): boolean {
  return useMediaQuery("(max-width: 639px)")
}

/**
 * 중간 화면인지 확인 (>= 768px) - Tailwind 'md' 브레이크포인트
 */
export function useIsMediumScreen(): boolean {
  return useMediaQuery("(min-width: 768px)")
}

/**
 * 큰 화면인지 확인 (>= 1024px) - Tailwind 'lg' 브레이크포인트
 */
export function useIsLargeScreen(): boolean {
  return useMediaQuery("(min-width: 1024px)")
}

/**
 * 아주 큰 화면인지 확인 (>= 1280px) - Tailwind 'xl' 브레이크포인트
 */
export function useIsExtraLargeScreen(): boolean {
  return useMediaQuery("(min-width: 1280px)")
}

/**
 * 다크 모드 선호 여부 확인
 */
export function usePrefersDarkMode(): boolean {
  return useMediaQuery("(prefers-color-scheme: dark)")
}

/**
 * 애니메이션 감소 선호 여부 확인 (접근성)
 */
export function usePrefersReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)")
}
