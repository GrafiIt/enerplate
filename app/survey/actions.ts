"use server"

import { createClient } from "@/lib/supabase/server"

export async function submitVote(name: string, voteType: "agree" | "disagree") {
  const supabase = await createClient()

  try {
    console.log("[v0] Submitting vote:", { name, voteType })
    const { error } = await supabase.from("survey_votes").insert({
      name: name.trim(),
      vote_type: voteType,
    })

    if (error) {
      console.error("[v0] 투표 오류:", error)
      return { success: false, message: "투표 중 오류가 발생했습니다." }
    }

    console.log("[v0] Vote submitted successfully")
    return {
      success: true,
      message: `투표가 완료되었습니다! (${voteType === "agree" ? "찬성" : "반대"})`,
    }
  } catch (error) {
    console.error("[v0] 투표 오류:", error)
    if (error instanceof Error) {
      console.error("[v0] Error message:", error.message)
    }
    return { success: false, message: "투표 중 오류가 발생했습니다." }
  }
}

export async function getResults() {
  const supabase = await createClient()

  try {
    console.log("[v0] Fetching vote results...")
    const { data, error } = await supabase.from("survey_votes").select("vote_type")

    if (error) {
      console.error("[v0] 결과 조회 오류:", error)
      return { success: false, agree: 0, disagree: 0 }
    }

    const agreeCount = data?.filter((vote) => vote.vote_type === "agree").length || 0
    const disagreeCount = data?.filter((vote) => vote.vote_type === "disagree").length || 0

    console.log("[v0] Vote results:", { agree: agreeCount, disagree: disagreeCount })
    return {
      success: true,
      agree: agreeCount,
      disagree: disagreeCount,
    }
  } catch (error) {
    console.error("[v0] 결과 조회 오류:", error)
    if (error instanceof Error) {
      console.error("[v0] Error message:", error.message)
    }
    return { success: false, agree: 0, disagree: 0 }
  }
}
