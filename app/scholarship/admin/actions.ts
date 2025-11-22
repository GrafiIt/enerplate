"use server"

import { createAdminClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { del } from "@vercel/blob"

export async function createBoardPost(formData: FormData) {
  try {
    const supabase = await createAdminClient()

    const title = formData.get("title") as string
    const content = formData.get("content") as string
    const isNotice = formData.get("is_notice") === "true"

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
      console.error("[v0] Error creating board post:", error)
      return { success: false, error: error.message }
    }

    revalidatePath("/scholarship/board")
    return { success: true, id: data.id }
  } catch (error) {
    console.error("[v0] Error creating board post:", error)
    return { success: false, error: "게시글 작성에 실패했습니다." }
  }
}

export async function updateBoardPost(id: number, formData: FormData) {
  try {
    const supabase = await createAdminClient()

    const title = formData.get("title") as string
    const content = formData.get("content") as string
    const isNotice = formData.get("is_notice") === "true"

    const { error } = await supabase
      .from("scholarship_board")
      .update({
        title,
        content,
        is_notice: isNotice,
      })
      .eq("id", id)

    if (error) {
      console.error("[v0] Error updating board post:", error)
      return { success: false, error: error.message }
    }

    revalidatePath("/scholarship/board")
    revalidatePath(`/scholarship/board/${id}`)
    return { success: true }
  } catch (error) {
    console.error("[v0] Error updating board post:", error)
    return { success: false, error: "게시글 수정에 실패했습니다." }
  }
}

export async function deleteBoardPost(id: number) {
  try {
    const supabase = await createAdminClient()

    // 첨부파일 먼저 삭제
    await supabase.from("board_attachments").delete().eq("board_id", id)

    // 게시글 삭제
    const { error } = await supabase.from("scholarship_board").delete().eq("id", id)

    if (error) {
      console.error("[v0] Error deleting board post:", error)
      return { success: false, error: error.message }
    }

    revalidatePath("/scholarship/board")
    return { success: true }
  } catch (error) {
    console.error("[v0] Error deleting board post:", error)
    return { success: false, error: "게시글 삭제에 실패했습니다." }
  }
}

export async function saveAttachment(boardId: number, filename: string, fileUrl: string, fileSize: number) {
  try {
    const supabase = await createAdminClient()

    const { error } = await supabase.from("board_attachments").insert({
      board_id: boardId,
      filename,
      file_url: fileUrl,
      file_size: fileSize,
    })

    if (error) {
      console.error("[v0] Error saving attachment:", error)
      return { success: false, error: error.message }
    }

    return { success: true }
  } catch (error) {
    console.error("[v0] Error saving attachment:", error)
    return { success: false, error: "첨부파일 저장에 실패했습니다." }
  }
}

export async function deleteAttachment(attachmentId: number): Promise<{ success: boolean; error?: string }> {
  try {
    console.log("[v0] Deleting attachment:", attachmentId)
    const supabase = await createAdminClient()

    // 첨부파일 정보 조회
    const { data: attachment, error: fetchError } = await supabase
      .from("board_attachments")
      .select("*")
      .eq("id", attachmentId)
      .single()

    if (fetchError || !attachment) {
      console.error("[v0] Error fetching attachment:", fetchError)
      return { success: false, error: "첨부파일을 찾을 수 없습니다." }
    }

    // Vercel Blob에서 파일 삭제
    try {
      await del(attachment.file_url)
      console.log("[v0] File deleted from Blob storage")
    } catch (blobError) {
      console.error("[v0] Error deleting from Blob:", blobError)
      // Blob 삭제 실패해도 DB 레코드는 삭제 진행
    }

    // DB에서 첨부파일 레코드 삭제
    const { error: deleteError } = await supabase.from("board_attachments").delete().eq("id", attachmentId)

    if (deleteError) {
      console.error("[v0] Error deleting attachment record:", deleteError)
      return { success: false, error: "첨부파일 삭제에 실패했습니다." }
    }

    console.log("[v0] Attachment deleted successfully")
    revalidatePath("/scholarship/board")
    return { success: true }
  } catch (error) {
    console.error("[v0] Error in deleteAttachment:", error)
    if (error instanceof Error) {
      console.error("[v0] Error message:", error.message)
    }
    return { success: false, error: "첨부파일 삭제 중 오류가 발생했습니다." }
  }
}

export type BoardPost = {
  id: number
  title: string
  content: string
  author: string
  views: number
  is_notice: boolean
  created_at: string
}

export type BoardAttachment = {
  id: number
  board_id: number
  filename: string
  file_url: string
  file_size: number
  created_at: string
}
