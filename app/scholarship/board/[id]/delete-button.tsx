"use client"

import { useRouter } from "next/navigation"
import { deleteBoardPost } from "../../admin/actions"
import { useState } from "react"

export default function DeleteButton({ postId }: { postId: number }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleDelete = async () => {
    if (!confirm("정말 삭제하시겠습니까?")) {
      return
    }

    setLoading(true)
    const result = await deleteBoardPost(postId)

    if (result.success) {
      router.push("/scholarship/board")
      router.refresh()
    } else {
      alert(result.error || "삭제에 실패했습니다.")
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
    >
      {loading ? "삭제 중..." : "삭제"}
    </button>
  )
}
