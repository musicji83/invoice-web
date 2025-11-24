// 🎯 이 파일이 하는 일: 로그인 폼 컴포넌트예요
// 📝 왜 필요한가요? 사용자가 이메일과 비밀번호로 로그인할 수 있게 해줘요
// 🔧 어떻게 작동하나요?
//    1. react-hook-form으로 폼 상태를 관리해요
//    2. zod로 입력값을 검증해요
//    3. 에러가 있으면 자동으로 에러 메시지를 보여줘요
//    4. 로그인 버튼을 누르면 onSubmit 함수가 실행돼요
// 💡 비유: 아파트 출입문처럼, 올바른 정보를 입력해야 들어갈 수 있어요!

"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { loginSchema, type LoginFormValues } from "@/lib/schemas/auth"

/**
 * 🔑 로그인 폼 Props
 */
interface LoginFormProps {
  onSubmit: (values: LoginFormValues) => Promise<void>
  onForgotPassword?: () => void
}

export function LoginForm({ onSubmit, onForgotPassword }: LoginFormProps) {
  // 💡 로딩 상태 관리 (버튼 비활성화 및 로딩 표시용)
  const [isLoading, setIsLoading] = useState(false)

  // 💡 react-hook-form 초기화
  // 비유: 시험지를 받아서 답안을 작성할 준비를 하는 것과 같아요
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema), // 💡 zod 스키마로 검증
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  })

  // 💡 폼 제출 핸들러
  // 비유: 시험지 답안을 제출하는 것과 같아요
  const handleSubmit = async (values: LoginFormValues) => {
    try {
      setIsLoading(true)
      await onSubmit(values)
    } catch (error) {
      console.error("로그인 오류:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        {/* 📧 이메일 입력 필드 */}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>이메일</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="example@email.com"
                  {...field}
                  disabled={isLoading}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* 🔒 비밀번호 입력 필드 */}
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>비밀번호</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="••••••••"
                  {...field}
                  disabled={isLoading}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* 💾 로그인 상태 유지 & 비밀번호 찾기 */}
        <div className="flex items-center justify-between">
          <FormField
            control={form.control}
            name="rememberMe"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    disabled={isLoading}
                  />
                </FormControl>
                <FormLabel className="text-sm font-normal cursor-pointer">
                  로그인 상태 유지
                </FormLabel>
              </FormItem>
            )}
          />

          {onForgotPassword && (
            <Button
              type="button"
              variant="link"
              className="px-0 text-sm"
              onClick={onForgotPassword}
              disabled={isLoading}
            >
              비밀번호를 잊으셨나요?
            </Button>
          )}
        </div>

        {/* 🚀 로그인 버튼 */}
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              로그인 중...
            </>
          ) : (
            "로그인"
          )}
        </Button>
      </form>
    </Form>
  )
}
