"use server"

import { cookies } from "next/headers"
import { createAdminClient } from "@/lib/supabase/server"

const VEHICLE_ADMIN_USERNAME = "human"
const VEHICLE_ADMIN_PASSWORD = "1024"

export async function vehicleLogin(username: string, password: string) {
  console.log("[v0] Vehicle login attempt:", username)

  const supabase = await createAdminClient()
  const { data: user, error } = await supabase
    .from("vehicle_users")
    .select("id, username")
    .eq("username", username)
    .eq("password", password)
    .single()

  if (error || !user) {
    console.log("[v0] Vehicle login failed")
    return { success: false, error: "아이디 또는 비밀번호가 올바르지 않습니다." }
  }

  const cookieStore = await cookies()
  cookieStore.set("vehicle_admin", "true", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  })
  console.log("[v0] Vehicle login successful")
  return { success: true }
}

export async function vehicleLogout() {
  const cookieStore = await cookies()
  cookieStore.delete("vehicle_admin")
  return { success: true }
}

export async function checkVehicleAuth() {
  const cookieStore = await cookies()
  const isAuthenticated = cookieStore.get("vehicle_admin")?.value === "true"
  return isAuthenticated
}
