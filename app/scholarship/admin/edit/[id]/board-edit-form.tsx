"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { updateBoardPost, saveAttachment, deleteAttachment, type BoardPost, type BoardAttachment } from "../../actions"
import Link from "next/link"
import { X } from "lucide-react"

export default function BoardEditForm({ post, attachments }: { post: BoardPost; attachments: BoardAttachment[] }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [files, setFiles] = useState<File[]>([])
  const [uploadingFiles, setUploadingFiles] = useState(false)
  const [existingAttachments, setExistingAttachments] = useState<BoardAttachment[]>(attachments)
  const [deletingAttachmentId, setDeletingAttachmentId] = useState<number | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const fileArray = Array.from(e.target.files)
      const maxSize = 50 * 1024 * 1024 // 50MB
      const oversizedFiles = fileArray.filter((f) => f.size > maxSize)

      if (oversizedFiles.length > 0) {
        alert(`다음 파일의 크기가 50MB를 초과합니다:\n${oversizedFiles.map((f) => f.name).join("\n")}`)
        return
      }

      setFiles(fileArray)
    }
  }

  const handleDeleteAttachment = async (attachmentId: number) => {
    if (!confirm("이 첨부파일을 삭제하시겠습니까?")) {
      return
    }

    setDeletingAttachmentId(attachmentId)
    const result = await deleteAttachment(attachmentId)

    if (result.success) {
      setExistingAttachments((prev) => prev.filter((att) => att.id !== attachmentId))
    } else {
      alert(result.error || "첨부파일 삭제에 실패했습니다.")
    }
    setDeletingAttachmentId(null)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    const formData = new FormData(e.currentTarget)

    // 게시글 수정
    const result = await updateBoardPost(post.id, formData)

    if (!result.success) {
      setError(result.error || "게시글 수정에 실패했습니다.")
      setLoading(false)
      return
    }

    // 첨부파일 업로드
    if (files.length > 0) {
      setUploadingFiles(true)
      const uploadErrors: string[] = []

      for (const file of files) {
        const fileFormData = new FormData()
        fileFormData.append("file", file)

        try {
          console.log("[v0] Uploading file:", file.name)

          const uploadResponse = await fetch("/api/upload", {
            method: "POST",
            body: fileFormData,
          })

          if (uploadResponse.ok) {
            const uploadData = await uploadResponse.json()
            console.log("[v0] File uploaded successfully:", uploadData)
            await saveAttachment(post.id, uploadData.filename, uploadData.url, uploadData.size)
          } else {
            const errorData = await uploadResponse.json()
            console.error("[v0] Upload failed:", errorData)
            uploadErrors.push(`${file.name}: ${errorData.error || "업로드 실패"}`)
          }
        } catch (err) {
          console.error("[v0] File upload error:", err)
          uploadErrors.push(`${file.name}: 네트워크 오류`)
        }
      }

      setUploadingFiles(false)

      if (uploadErrors.length > 0) {
        alert(`일부 파일 업로드에 실패했습니다:\n${uploadErrors.join("\n")}`)
      }
    }

    router.push(`/scholarship/board/${post.id}`)
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
          제목 <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="title"
          name="title"
          defaultValue={post.title}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a72a9] focus:border-transparent"
        />
      </div>

      <div>
        <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
          내용 <span className="text-red-500">*</span>
        </label>
        <textarea
          id="content"
          name="content"
          defaultValue={post.content}
          required
          rows={15}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a72a9] focus:border-transparent"
        />
      </div>

      <div>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="is_notice"
            value="true"
            defaultChecked={post.is_notice}
            className="w-4 h-4 text-[#4a72a9]"
          />
          <span className="text-sm font-medium text-gray-700">공지사항으로 등록</span>
        </label>
      </div>

      {existingAttachments.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">기존 첨부파일</label>
          <div className="space-y-2">
            {existingAttachments.map((attachment) => (
              <div
                key={attachment.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
              >
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <span className="text-sm text-gray-700 truncate">{attachment.filename}</span>
                  <span className="text-xs text-gray-500">({(attachment.file_size / 1024).toFixed(1)} KB)</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteAttachment(attachment.id)}
                  disabled={deletingAttachmentId === attachment.id}
                  className="ml-2 p-1 text-red-600 hover:bg-red-50 rounded transition-colors disabled:opacity-50"
                  title="첨부파일 삭제"
                >
                  {deletingAttachmentId === attachment.id ? (
                    <span className="text-xs">삭제중...</span>
                  ) : (
                    <X className="w-4 h-4" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <label htmlFor="files" className="block text-sm font-medium text-gray-700 mb-2">
          첨부파일 추가 <span className="text-xs text-gray-500">(최대 50MB)</span>
        </label>
        <input
          type="file"
          id="files"
          multiple
          onChange={handleFileChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a72a9] focus:border-transparent"
        />
        {files.length > 0 && (
          <div className="mt-2 text-sm text-gray-600">
            {files.length}개의 파일 선택됨: {files.map((f) => f.name).join(", ")}
          </div>
        )}
      </div>

      {error && <div className="text-red-600 text-sm">{error}</div>}

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={loading || uploadingFiles}
          className="flex-1 bg-[#4a72a9] text-white py-3 rounded-lg hover:bg-[#3a5a89] transition-colors disabled:opacity-50"
        >
          {uploadingFiles ? "파일 업로드 중..." : loading ? "수정 중..." : "수정 완료"}
        </button>
        <Link
          href={`/scholarship/board/${post.id}`}
          className="flex-1 bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600 transition-colors text-center"
        >
          취소
        </Link>
      </div>
    </form>
  )
}
