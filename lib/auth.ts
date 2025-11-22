"use server"

import { cookies } from "next/headers"

const ADMIN_USERNAME = "admin"
const ADMIN_PASSWORD = "essa1004@"
const SESSION_COOKIE = "scholarship_admin_session"

export async function login(username: string, password: string): Promise<{ success: boolean; error?: string }> {
  console.log("[v0] Login attempt:", { username })

  try {
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      console.log("[v0] Credentials valid, setting cookie")
      const cookieStore = await cookies()
      // 세션 쿠키 설정 (7일 유효)
      cookieStore.set(SESSION_COOKIE, "authenticated", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: "/",
      })
      console.log("[v0] Cookie set successfully")
      return { success: true }
    }

    console.log("[v0] Invalid credentials")
    return { success: false, error: "아이디 또는 비밀번호가 올바르지 않습니다." }
  } catch (error) {
    console.error("[v0] Login error:", error)
    return { success: false, error: "로그인 중 오류가 발생했습니다." }
  }
}

export async function logout(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE)
}

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies()
  const session = cookieStore.get(SESSION_COOKIE)
  return session?.value === "authenticated"
}
