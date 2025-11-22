"use server"

import { cookies } from "next/headers"
import { createAdminClient } from "@/lib/supabase/server"

export async function vehicleLogin(username: string, password: string) {
  console.log("[v0] K사 Vehicle login attempt:", username)

  const supabase = await createAdminClient()
  const { data: user, error } = await supabase
    .from("vehicle_users_k")
    .select("id, username")
    .eq("username", username)
    .eq("password", password)
    .maybeSingle()

  console.log("[v0] K사 Query result:", { user, error })

  if (error || !user) {
    console.log("[v0] K사 Vehicle login failed")
    return { success: false, error: "아이디 또는 비밀번호가 올바르지 않습니다." }
  }

  const cookieStore = await cookies()
  cookieStore.set("vehicle_admin_k", "true", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  })
  console.log("[v0] K사 Vehicle login successful")
  return { success: true }
}

export async function vehicleLogout() {
  const cookieStore = await cookies()
  cookieStore.delete("vehicle_admin_k")
  return { success: true }
}

export async function checkVehicleAuthK() {
  const cookieStore = await cookies()
  const isAuthenticated = cookieStore.get("vehicle_admin_k")?.value === "true"
  return isAuthenticated
}

export async function checkVehicleAuth() {
  return checkVehicleAuthK()
}
