// 🎯 이 파일이 하는 일: 날짜, 숫자, 텍스트를 보기 좋게 포맷팅하는 유틸리티 함수들이에요
// 📝 왜 필요한가요? 데이터를 사용자에게 보여줄 때 읽기 쉬운 형태로 변환해줘요
// 🔧 어떻게 작동하나요?
//    1. formatDate: 날짜를 원하는 형식으로 변환
//    2. formatNumber: 숫자에 콤마 추가
//    3. formatCurrency: 통화 형식으로 변환
//    4. formatRelativeTime: "3일 전" 같은 상대 시간 표시
// 💡 비유: 번역기처럼, 컴퓨터 데이터를 사람이 읽기 쉬운 형태로 바꿔줘요!

import { format, formatDistanceToNow, formatRelative } from "date-fns"
import { ko } from "date-fns/locale"

/**
 * 📅 날짜를 지정된 형식으로 포맷팅해요
 * @param date - 포맷팅할 날짜 (Date 객체 또는 문자열)
 * @param formatStr - 원하는 날짜 형식 (기본값: "yyyy-MM-dd")
 * @returns 포맷팅된 날짜 문자열
 *
 * @example
 * formatDate(new Date()) // "2025-11-24"
 * formatDate(new Date(), "yyyy년 MM월 dd일") // "2025년 11월 24일"
 * formatDate(new Date(), "PPP") // "2025년 11월 24일" (한국어)
 */
export function formatDate(
  date: Date | string | number,
  formatStr: string = "yyyy-MM-dd"
): string {
  try {
    // 💡 문자열이나 숫자를 Date 객체로 변환해요
    const dateObj = typeof date === "string" || typeof date === "number"
      ? new Date(date)
      : date

    // 💡 date-fns 라이브러리로 포맷팅해요
    return format(dateObj, formatStr, { locale: ko })
  } catch (error) {
    console.error("날짜 포맷팅 오류:", error)
    return "Invalid Date"
  }
}

/**
 * ⏰ 상대적인 시간을 표시해요 (예: "3일 전", "2시간 전")
 * @param date - 기준 날짜
 * @param addSuffix - "전"을 붙일지 여부 (기본값: true)
 * @returns 상대 시간 문자열
 *
 * @example
 * formatRelativeTime(new Date(Date.now() - 3600000)) // "약 1시간 전"
 * formatRelativeTime(new Date(Date.now() - 86400000)) // "1일 전"
 */
export function formatRelativeTime(
  date: Date | string | number,
  addSuffix: boolean = true
): string {
  try {
    const dateObj = typeof date === "string" || typeof date === "number"
      ? new Date(date)
      : date

    return formatDistanceToNow(dateObj, {
      addSuffix,
      locale: ko
    })
  } catch (error) {
    console.error("상대 시간 포맷팅 오류:", error)
    return "Invalid Date"
  }
}

/**
 * 📆 상대적인 날짜를 표시해요 (예: "오늘 오후 3:30", "어제 오전 10:15")
 * @param date - 기준 날짜
 * @param baseDate - 비교 기준 날짜 (기본값: 현재)
 * @returns 상대 날짜 문자열
 *
 * @example
 * formatRelativeDate(new Date()) // "오늘 오후 3:30"
 * formatRelativeDate(new Date(Date.now() - 86400000)) // "어제 오전 10:15"
 */
export function formatRelativeDate(
  date: Date | string | number,
  baseDate: Date = new Date()
): string {
  try {
    const dateObj = typeof date === "string" || typeof date === "number"
      ? new Date(date)
      : date

    return formatRelative(dateObj, baseDate, { locale: ko })
  } catch (error) {
    console.error("상대 날짜 포맷팅 오류:", error)
    return "Invalid Date"
  }
}

/**
 * 🔢 숫자에 천 단위 구분 기호(콤마)를 추가해요
 * @param num - 포맷팅할 숫자
 * @param decimals - 소수점 자릿수 (선택사항)
 * @returns 포맷팅된 숫자 문자열
 *
 * @example
 * formatNumber(1234567) // "1,234,567"
 * formatNumber(1234.5678, 2) // "1,234.57"
 */
export function formatNumber(num: number, decimals?: number): string {
  try {
    return new Intl.NumberFormat("ko-KR", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(num)
  } catch (error) {
    console.error("숫자 포맷팅 오류:", error)
    return num.toString()
  }
}

/**
 * 💰 숫자를 통화 형식으로 변환해요
 * @param amount - 금액
 * @param currency - 통화 코드 (기본값: "KRW" - 한국 원)
 * @returns 통화 형식 문자열
 *
 * @example
 * formatCurrency(1234567) // "₩1,234,567"
 * formatCurrency(1234.56, "USD") // "$1,234.56"
 */
export function formatCurrency(
  amount: number,
  currency: string = "KRW"
): string {
  try {
    return new Intl.NumberFormat("ko-KR", {
      style: "currency",
      currency: currency,
    }).format(amount)
  } catch (error) {
    console.error("통화 포맷팅 오류:", error)
    return `${currency} ${amount}`
  }
}

/**
 * 📊 숫자를 컴팩트한 형식으로 변환해요 (예: 1K, 1M)
 * @param num - 변환할 숫자
 * @returns 컴팩트한 숫자 문자열
 *
 * @example
 * formatCompactNumber(1234) // "1.2천"
 * formatCompactNumber(1234567) // "123만"
 * formatCompactNumber(1234567890) // "12억"
 */
export function formatCompactNumber(num: number): string {
  try {
    return new Intl.NumberFormat("ko-KR", {
      notation: "compact",
      compactDisplay: "short",
    }).format(num)
  } catch (error) {
    console.error("컴팩트 숫자 포맷팅 오류:", error)
    return num.toString()
  }
}

/**
 * 📏 파일 크기를 읽기 쉬운 형식으로 변환해요
 * @param bytes - 바이트 단위 크기
 * @param decimals - 소수점 자릿수 (기본값: 2)
 * @returns 포맷팅된 파일 크기 문자열
 *
 * @example
 * formatFileSize(1024) // "1 KB"
 * formatFileSize(1234567) // "1.18 MB"
 * formatFileSize(1234567890) // "1.15 GB"
 */
export function formatFileSize(bytes: number, decimals: number = 2): string {
  if (bytes === 0) return "0 Bytes"

  const k = 1024
  const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(decimals))} ${sizes[i]}`
}

/**
 * 📝 텍스트를 지정된 길이로 자르고 "..."를 추가해요
 * @param text - 자를 텍스트
 * @param maxLength - 최대 길이
 * @param suffix - 추가할 접미사 (기본값: "...")
 * @returns 잘린 텍스트
 *
 * @example
 * truncateText("안녕하세요 반갑습니다", 5) // "안녕하세..."
 * truncateText("Hello World", 5, "..") // "Hello.."
 */
export function truncateText(
  text: string,
  maxLength: number,
  suffix: string = "..."
): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + suffix
}

/**
 * 🔤 문자열의 첫 글자를 대문자로 변환해요
 * @param str - 변환할 문자열
 * @returns 첫 글자가 대문자인 문자열
 *
 * @example
 * capitalize("hello world") // "Hello world"
 */
export function capitalize(str: string): string {
  if (!str) return str
  return str.charAt(0).toUpperCase() + str.slice(1)
}

/**
 * 🔠 문자열을 제목 케이스로 변환해요 (각 단어의 첫 글자를 대문자로)
 * @param str - 변환할 문자열
 * @returns 제목 케이스 문자열
 *
 * @example
 * toTitleCase("hello world") // "Hello World"
 */
export function toTitleCase(str: string): string {
  return str.replace(/\b\w/g, (char) => char.toUpperCase())
}

/**
 * 📧 이메일 주소를 마스킹해요 (개인정보 보호)
 * @param email - 마스킹할 이메일
 * @returns 마스킹된 이메일
 *
 * @example
 * maskEmail("user@example.com") // "u***@example.com"
 */
export function maskEmail(email: string): string {
  const [username, domain] = email.split("@")
  const maskedUsername = username[0] + "*".repeat(username.length - 1)
  return `${maskedUsername}@${domain}`
}

/**
 * 📞 전화번호를 포맷팅해요
 * @param phone - 전화번호 (숫자만)
 * @returns 포맷팅된 전화번호
 *
 * @example
 * formatPhoneNumber("01012345678") // "010-1234-5678"
 */
export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, "")
  const match = cleaned.match(/^(\d{3})(\d{4})(\d{4})$/)
  if (match) {
    return `${match[1]}-${match[2]}-${match[3]}`
  }
  return phone
}
