// 🎯 이 파일이 하는 일: 인증 관련 폼의 검증 규칙을 정의해요
// 📝 왜 필요한가요? 사용자가 입력한 데이터가 올바른지 확인하고, 잘못된 입력을 막아요
// 🔧 어떻게 작동하나요?
//    1. Zod로 검증 스키마를 정의해요
//    2. react-hook-form과 함께 사용해서 폼을 검증해요
//    3. 에러 메시지를 자동으로 보여줘요
// 💡 비유: 보안 검색대처럼, 들어오는 데이터를 확인하고 문제가 있으면 막아요!

import { z } from "zod"

/**
 * 📧 이메일 검증 스키마
 * 💡 이메일 형식이 올바른지 확인해요
 */
export const emailSchema = z
  .string()
  .min(1, "이메일을 입력해주세요")
  .email("올바른 이메일 형식이 아닙니다")

/**
 * 🔒 비밀번호 검증 스키마
 * 💡 비밀번호가 충분히 강력한지 확인해요
 */
export const passwordSchema = z
  .string()
  .min(8, "비밀번호는 최소 8자 이상이어야 합니다")
  .regex(/[a-z]/, "비밀번호는 소문자를 포함해야 합니다")
  .regex(/[A-Z]/, "비밀번호는 대문자를 포함해야 합니다")
  .regex(/[0-9]/, "비밀번호는 숫자를 포함해야 합니다")
  .regex(/[^a-zA-Z0-9]/, "비밀번호는 특수문자를 포함해야 합니다")

/**
 * 🔓 로그인 폼 스키마
 * 💡 로그인할 때 필요한 정보를 검증해요
 *
 * @example
 * const form = useForm<LoginFormValues>({
 *   resolver: zodResolver(loginSchema),
 *   defaultValues: {
 *     email: "",
 *     password: "",
 *   }
 * })
 */
export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "비밀번호를 입력해주세요"),
  rememberMe: z.boolean().optional(),
})

/**
 * 🆕 회원가입 폼 스키마
 * 💡 회원가입할 때 필요한 정보를 검증해요
 *
 * @example
 * const form = useForm<SignupFormValues>({
 *   resolver: zodResolver(signupSchema),
 *   defaultValues: {
 *     name: "",
 *     email: "",
 *     password: "",
 *     confirmPassword: "",
 *   }
 * })
 */
export const signupSchema = z
  .object({
    name: z
      .string()
      .min(2, "이름은 최소 2자 이상이어야 합니다")
      .max(50, "이름은 최대 50자까지 가능합니다")
      .regex(/^[가-힣a-zA-Z\s]+$/, "이름은 한글, 영문만 입력 가능합니다"),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string().min(1, "비밀번호 확인을 입력해주세요"),
    agreeToTerms: z.boolean().refine((val) => val === true, {
      message: "이용약관에 동의해야 합니다",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "비밀번호가 일치하지 않습니다",
    path: ["confirmPassword"], // 💡 에러가 표시될 필드 지정
  })

/**
 * 🔑 비밀번호 재설정 요청 스키마
 * 💡 비밀번호를 잊어버렸을 때 사용해요
 */
export const forgotPasswordSchema = z.object({
  email: emailSchema,
})

/**
 * 🔄 비밀번호 변경 스키마
 * 💡 새 비밀번호를 설정할 때 사용해요
 */
export const resetPasswordSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: z.string().min(1, "비밀번호 확인을 입력해주세요"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "비밀번호가 일치하지 않습니다",
    path: ["confirmPassword"],
  })

/**
 * 👤 프로필 업데이트 스키마
 * 💡 사용자 정보를 수정할 때 사용해요
 */
export const updateProfileSchema = z.object({
  name: z
    .string()
    .min(2, "이름은 최소 2자 이상이어야 합니다")
    .max(50, "이름은 최대 50자까지 가능합니다")
    .optional(),
  bio: z
    .string()
    .max(500, "소개는 최대 500자까지 가능합니다")
    .optional(),
  website: z
    .string()
    .url("올바른 URL 형식이 아닙니다")
    .optional()
    .or(z.literal("")),
  phone: z
    .string()
    .regex(/^01[0-9]-[0-9]{4}-[0-9]{4}$/, "올바른 전화번호 형식이 아닙니다 (예: 010-1234-5678)")
    .optional()
    .or(z.literal("")),
})

/**
 * 📞 연락처 폼 스키마
 * 💡 문의하기 폼에서 사용해요
 */
export const contactSchema = z.object({
  name: z
    .string()
    .min(2, "이름은 최소 2자 이상이어야 합니다")
    .max(50, "이름은 최대 50자까지 가능합니다"),
  email: emailSchema,
  subject: z
    .string()
    .min(5, "제목은 최소 5자 이상이어야 합니다")
    .max(100, "제목은 최대 100자까지 가능합니다"),
  message: z
    .string()
    .min(10, "메시지는 최소 10자 이상이어야 합니다")
    .max(1000, "메시지는 최대 1000자까지 가능합니다"),
})

/**
 * 📝 TypeScript 타입 추출
 * 💡 스키마에서 TypeScript 타입을 자동으로 생성해요
 */
export type LoginFormValues = z.infer<typeof loginSchema>
export type SignupFormValues = z.infer<typeof signupSchema>
export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>
export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>
export type UpdateProfileFormValues = z.infer<typeof updateProfileSchema>
export type ContactFormValues = z.infer<typeof contactSchema>
