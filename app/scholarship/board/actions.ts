"use server"

import { createClient, createAdminClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export interface BoardPost {
  id: number
  title: string
  content: string
  author: string
  views: number
  created_at: string
  is_notice: boolean
}

export interface BoardAttachment {
  id: number
  board_id: number
  filename: string
  file_url: string
  file_size: number
  created_at: string
}

export async function getBoardPosts(): Promise<BoardPost[]> {
  try {
    console.log("[v0] Fetching board posts...")
    const supabase = await createClient()
    console.log("[v0] Supabase client created successfully")

    const { data, error } = await supabase
      .from("scholarship_board")
      .select("*")
      .order("is_notice", { ascending: false })
      .order("created_at", { ascending: false })

    if (error) {
      console.error("[v0] Supabase query error:", error)
      return []
    }

    console.log("[v0] Board posts fetched successfully:", data?.length || 0)
    return (data as BoardPost[]) || []
  } catch (error) {
    console.error("[v0] Error in getBoardPosts:", error)
    if (error instanceof Error) {
      console.error("[v0] Error message:", error.message)
    }
    return []
  }
}

export async function getBoardPost(id: number): Promise<BoardPost | null> {
  try {
    console.log("[v0] Fetching board post:", id)
    const supabase = await createClient()

    // 조회수 증가
    const { error: rpcError } = await supabase.rpc("increment_board_views", { post_id: id })

    if (rpcError) {
      console.error("[v0] Error incrementing views:", rpcError)
    }

    // 게시글 조회
    const { data, error } = await supabase.from("scholarship_board").select("*").eq("id", id).single()

    if (error) {
      console.error("[v0] Error fetching board post:", error)
      return null
    }

    console.log("[v0] Board post fetched successfully")
    return data as BoardPost
  } catch (error) {
    console.error("[v0] Error in getBoardPost:", error)
    if (error instanceof Error) {
      console.error("[v0] Error message:", error.message)
    }
    return null
  }
}

export async function getBoardAttachments(boardId: number): Promise<BoardAttachment[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from("board_attachments")
      .select("*")
      .eq("board_id", boardId)
      .order("created_at", { ascending: true })

    if (error) {
      console.error("[v0] Error fetching attachments:", error)
      return []
    }

    return (data as BoardAttachment[]) || []
  } catch (error) {
    console.error("[v0] Error in getBoardAttachments:", error)
    return []
  }
}

export async function createBoardPost(formData: FormData): Promise<{ success: boolean; id?: number; error?: string }> {
  try {
    console.log("[v0] Creating board post...")
    const title = formData.get("title") as string
    const content = formData.get("content") as string
    const isNotice = formData.get("is_notice") === "true"

    if (!title || !content) {
      return { success: false, error: "제목과 내용을 입력해주세요." }
    }

    const supabase = await createAdminClient()
    const { data, error } = await supabase
      .from("scholarship_board")
      .insert({
        title,
        content,
        author: "관리자",
        is_notice: isNotice,
      })
      .select()
      .single()

    if (error) {
      console.error("[v0] Error creating post:", error)
      return { success: false, error: "게시글 작성에 실패했습니다." }
    }

    console.log("[v0] Board post created successfully:", data.id)
    revalidatePath("/scholarship/board")
    return { success: true, id: data.id }
  } catch (error) {
    console.error("[v0] Error in createBoardPost:", error)
    if (error instanceof Error) {
      console.error("[v0] Error message:", error.message)
    }
    return { success: false, error: "게시글 작성 중 오류가 발생했습니다." }
  }
}

export async function updateBoardPost(id: number, formData: FormData): Promise<{ success: boolean; error?: string }> {
  try {
    console.log("[v0] Updating board post:", id)
    const title = formData.get("title") as string
    const content = formData.get("content") as string
    const isNotice = formData.get("is_notice") === "true"

    if (!title || !content) {
      return { success: false, error: "제목과 내용을 입력해주세요." }
    }

    const supabase = await createAdminClient()
    const { error } = await supabase
      .from("scholarship_board")
      .update({
        title,
        content,
        is_notice: isNotice,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)

    if (error) {
      console.error("[v0] Error updating post:", error)
      return { success: false, error: "게시글 수정에 실패했습니다." }
    }

    console.log("[v0] Board post updated successfully")
    revalidatePath("/scholarship/board")
    revalidatePath(`/scholarship/board/${id}`)
    return { success: true }
  } catch (error) {
    console.error("[v0] Error in updateBoardPost:", error)
    if (error instanceof Error) {
      console.error("[v0] Error message:", error.message)
    }
    return { success: false, error: "게시글 수정 중 오류가 발생했습니다." }
  }
}

export async function deleteBoardPost(id: number): Promise<{ success: boolean; error?: string }> {
  try {
    console.log("[v0] Deleting board post:", id)
    const supabase = await createAdminClient()

    // 먼저 첨부파일 삭제
    const { error: attachmentError } = await supabase.from("board_attachments").delete().eq("board_id", id)

    if (attachmentError) {
      console.error("[v0] Error deleting attachments:", attachmentError)
    }

    // 게시글 삭제
    const { error } = await supabase.from("scholarship_board").delete().eq("id", id)

    if (error) {
      console.error("[v0] Error deleting post:", error)
      return { success: false, error: "게시글 삭제에 실패했습니다." }
    }

    console.log("[v0] Board post deleted successfully")
    revalidatePath("/scholarship/board")
    return { success: true }
  } catch (error) {
    console.error("[v0] Error in deleteBoardPost:", error)
    if (error instanceof Error) {
      console.error("[v0] Error message:", error.message)
    }
    return { success: false, error: "게시글 삭제 중 오류가 발생했습니다." }
  }
}

export async function saveAttachment(
  boardId: number,
  filename: string,
  fileUrl: string,
  fileSize: number,
): Promise<{ success: boolean; error?: string }> {
  try {
    console.log("[v0] Saving attachment for board:", boardId)
    const supabase = await createAdminClient()
    const { error } = await supabase.from("board_attachments").insert({
      board_id: boardId,
      filename,
      file_url: fileUrl,
      file_size: fileSize,
    })

    if (error) {
      console.error("[v0] Error saving attachment:", error)
      return { success: false, error: "첨부파일 저장에 실패했습니다." }
    }

    console.log("[v0] Attachment saved successfully")
    return { success: true }
  } catch (error) {
    console.error("[v0] Error in saveAttachment:", error)
    if (error instanceof Error) {
      console.error("[v0] Error message:", error.message)
    }
    return { success: false, error: "첨부파일 저장 중 오류가 발생했습니다." }
  }
}
