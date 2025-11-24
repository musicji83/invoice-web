// 🎯 이 파일이 하는 일: 로컬 스토리지에 데이터를 저장하고 불러오는 훅이에요
// 📝 왜 필요한가요? 브라우저를 닫아도 데이터를 유지하고 싶을 때 사용해요
// 🔧 어떻게 작동하나요?
//    1. 초기값을 설정하거나 저장된 값을 불러와요
//    2. 값이 변경되면 자동으로 로컬 스토리지에 저장해요
//    3. useState처럼 사용할 수 있어요
// 💡 비유: 일기장처럼, 브라우저를 닫아도 데이터가 사라지지 않아요!

"use client"

import { useState, useEffect } from "react"

/**
 * 🗄️ 로컬 스토리지와 동기화되는 상태를 관리하는 훅
 *
 * @param key - 로컬 스토리지 키
 * @param initialValue - 초기값 (저장된 값이 없을 때 사용)
 * @returns [storedValue, setValue] - useState와 동일한 방식으로 사용
 *
 * @example
 * function MyComponent() {
 *   const [name, setName] = useLocalStorage<string>("userName", "Guest")
 *   const [count, setCount] = useLocalStorage<number>("count", 0)
 *
 *   return (
 *     <div>
 *       <p>Name: {name}</p>
 *       <button onClick={() => setName("John")}>Set Name</button>
 *
 *       <p>Count: {count}</p>
 *       <button onClick={() => setCount(count + 1)}>Increment</button>
 *     </div>
 *   )
 * }
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((val: T) => T)) => void] {
  // 💡 초기 상태 설정 함수
  // 비유: 일기장을 처음 펼쳤을 때, 마지막에 쓴 내용을 읽어오는 것과 같아요
  const [storedValue, setStoredValue] = useState<T>(() => {
    // 💡 SSR 환경 체크 (서버에서는 window 객체가 없어요)
    if (typeof window === "undefined") {
      return initialValue
    }

    try {
      // 💡 로컬 스토리지에서 값을 가져와요
      const item = window.localStorage.getItem(key)
      // 💡 값이 있으면 JSON 파싱, 없으면 초기값 반환
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      // 💡 에러 발생 시 (파싱 오류 등) 초기값 반환
      console.error(`Error reading localStorage key "${key}":`, error)
      return initialValue
    }
  })

  // 💡 값을 설정하고 로컬 스토리지에 저장하는 함수
  // 비유: 일기장에 새로운 내용을 쓰는 것과 같아요
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      // 💡 함수 형태의 업데이트 지원 (useState와 동일)
      // 예: setValue(prev => prev + 1)
      const valueToStore = value instanceof Function ? value(storedValue) : value

      // 💡 상태 업데이트
      setStoredValue(valueToStore)

      // 💡 로컬 스토리지에 저장 (SSR 환경 체크)
      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, JSON.stringify(valueToStore))
      }
    } catch (error) {
      // 💡 에러 발생 시 (저장 공간 부족 등)
      console.error(`Error setting localStorage key "${key}":`, error)
    }
  }

  // 💡 다른 탭/창에서 값이 변경되었을 때 동기화
  // 비유: 다른 사람이 같은 일기장에 글을 쓰면, 내 화면도 자동으로 업데이트되는 것과 같아요
  useEffect(() => {
    if (typeof window === "undefined") return

    const handleStorageChange = (e: StorageEvent) => {
      // 💡 현재 키와 관련된 변경인지 확인
      if (e.key === key && e.newValue !== null) {
        try {
          setStoredValue(JSON.parse(e.newValue))
        } catch (error) {
          console.error(`Error parsing localStorage value for key "${key}":`, error)
        }
      }
    }

    // 💡 storage 이벤트 리스너 등록
    window.addEventListener("storage", handleStorageChange)

    // 💡 클린업: 컴포넌트 언마운트 시 리스너 제거
    return () => {
      window.removeEventListener("storage", handleStorageChange)
    }
  }, [key])

  return [storedValue, setValue]
}

/**
 * 🗑️ 로컬 스토리지에서 특정 키를 제거하는 헬퍼 함수
 *
 * @param key - 제거할 로컬 스토리지 키
 *
 * @example
 * removeFromLocalStorage("userName")
 */
export function removeFromLocalStorage(key: string): void {
  try {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(key)
    }
  } catch (error) {
    console.error(`Error removing localStorage key "${key}":`, error)
  }
}

/**
 * 🧹 로컬 스토리지를 완전히 비우는 헬퍼 함수
 *
 * @example
 * clearLocalStorage()
 */
export function clearLocalStorage(): void {
  try {
    if (typeof window !== "undefined") {
      window.localStorage.clear()
    }
  } catch (error) {
    console.error("Error clearing localStorage:", error)
  }
}
