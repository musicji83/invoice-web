// 🎯 이 파일이 하는 일: 빠르게 발생하는 이벤트를 지연시켜 성능을 최적화하는 훅이에요
// 📝 왜 필요한가요? 검색창에 타이핑할 때마다 API를 호출하면 비효율적이니, 입력이 멈췄을 때만 호출해요
// 🔧 어떻게 작동하나요?
//    1. 값이 변경될 때마다 타이머를 시작해요
//    2. 지정된 시간(delay) 동안 추가 변경이 없으면 값을 업데이트해요
//    3. 중간에 값이 다시 변경되면 타이머를 리셋해요
// 💡 비유: 엘리베이터처럼, 사람들이 계속 타면 문을 닫지 않고 기다리다가, 잠깐 멈추면 출발해요!

"use client"

import { useEffect, useState } from "react"

/**
 * ⏱️ 값의 변경을 지연시키는 디바운스 훅
 *
 * @param value - 디바운스할 값
 * @param delay - 지연 시간 (밀리초, 기본값: 500ms)
 * @returns 디바운스된 값
 *
 * @example
 * // 검색 입력 디바운스
 * function SearchComponent() {
 *   const [searchTerm, setSearchTerm] = useState("")
 *   const debouncedSearchTerm = useDebounce(searchTerm, 500)
 *
 *   useEffect(() => {
 *     if (debouncedSearchTerm) {
 *       // 💡 사용자가 타이핑을 멈춘 후 500ms 후에만 실행돼요
 *       fetchSearchResults(debouncedSearchTerm)
 *     }
 *   }, [debouncedSearchTerm])
 *
 *   return (
 *     <input
 *       value={searchTerm}
 *       onChange={(e) => setSearchTerm(e.target.value)}
 *       placeholder="Search..."
 *     />
 *   )
 * }
 */
export function useDebounce<T>(value: T, delay: number = 500): T {
  // 💡 디바운스된 값을 저장하는 상태
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    // 💡 타이머 설정
    // 비유: 엘리베이터 문이 닫히기 전 대기 시간을 설정하는 것과 같아요
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    // 💡 클린업 함수: 값이 다시 변경되면 이전 타이머를 취소해요
    // 비유: 사람이 더 타면 엘리베이터 문 닫기를 취소하고 다시 대기하는 것과 같아요
    return () => {
      clearTimeout(timer)
    }
  }, [value, delay]) // value나 delay가 변경될 때마다 실행

  return debouncedValue
}

/**
 * 🎯 디바운스된 콜백 함수를 반환하는 훅
 *
 * @param callback - 실행할 함수
 * @param delay - 지연 시간 (밀리초, 기본값: 500ms)
 * @returns 디바운스된 콜백 함수
 *
 * @example
 * function FormComponent() {
 *   const debouncedSave = useDebouncedCallback((data) => {
 *     saveToServer(data)
 *   }, 1000)
 *
 *   const handleChange = (e) => {
 *     const newData = e.target.value
 *     // 💡 타이핑할 때마다 호출되지만, 1초 후에만 실제로 저장돼요
 *     debouncedSave(newData)
 *   }
 *
 *   return <input onChange={handleChange} />
 * }
 */
export function useDebouncedCallback<T extends (...args: any[]) => any>(
  callback: T,
  delay: number = 500
): (...args: Parameters<T>) => void {
  useEffect(() => {
    // 💡 타이머 ID를 저장할 변수
    let timeoutId: NodeJS.Timeout | null = null

    return () => {
      // 💡 컴포넌트 언마운트 시 타이머 정리
      if (timeoutId) {
        clearTimeout(timeoutId)
      }
    }
  }, [])

  return (...args: Parameters<T>) => {
    // 💡 이전 타이머가 있으면 취소
    const timeoutId = setTimeout(() => {
      callback(...args)
    }, delay)
  }
}
