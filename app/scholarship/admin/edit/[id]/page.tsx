import { redirect, notFound } from "next/navigation"
import { isAuthenticated } from "@/lib/auth"
import { getBoardPost, getBoardAttachments } from "../../../board/actions"
import BoardEditForm from "./board-edit-form"

export default async function EditPage({ params }: { params: { id: string } }) {
  const isAdmin = await isAuthenticated()

  if (!isAdmin) {
    redirect("/scholarship/admin/login")
  }

  const postId = Number.parseInt(params.id)

  if (isNaN(postId)) {
    notFound()
  }

  const [post, attachments] = await Promise.all([getBoardPost(postId), getBoardAttachments(postId)])

  if (!post) {
    notFound()
  }

  return (
    <div className="container mx-auto px-5 py-8">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-[#4a72a9] mb-8 pb-4 border-b-2 border-[#4a72a9]">게시글 수정</h1>
        <BoardEditForm post={post} attachments={attachments} />
      </div>
    </div>
  )
}
