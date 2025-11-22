"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createBoardPost, saveAttachment } from "../actions"
import Link from "next/link"

export default function BoardWriteForm() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [files, setFiles] = useState<File[]>([])
  const [uploadingFiles, setUploadingFiles] = useState(false)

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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    const formData = new FormData(e.currentTarget)

    // 게시글 작성
    const result = await createBoardPost(formData)

    if (!result.success) {
      setError(result.error || "게시글 작성에 실패했습니다.")
      setLoading(false)
      return
    }

    // 첨부파일 업로드
    if (files.length > 0 && result.id) {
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
            await saveAttachment(result.id, uploadData.filename, uploadData.url, uploadData.size)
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

    router.push("/scholarship/board")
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
          required
          rows={15}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a72a9] focus:border-transparent"
        />
      </div>

      <div>
        <label className="flex items-center gap-2">
          <input type="checkbox" name="is_notice" value="true" className="w-4 h-4 text-[#4a72a9]" />
          <span className="text-sm font-medium text-gray-700">공지사항으로 등록</span>
        </label>
      </div>

      <div>
        <label htmlFor="files" className="block text-sm font-medium text-gray-700 mb-2">
          첨부파일 <span className="text-xs text-gray-500">(최대 50MB)</span>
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
          {uploadingFiles ? "파일 업로드 중..." : loading ? "작성 중..." : "작성 완료"}
        </button>
        <Link
          href="/scholarship/board"
          className="flex-1 bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600 transition-colors text-center"
        >
          취소
        </Link>
      </div>
    </form>
  )
}
