import Link from "next/link"
import { notFound } from "next/navigation"
import { getBoardPost, getBoardAttachments } from "../actions"
import { isAuthenticated } from "@/lib/auth"
import DeleteButton from "./delete-button"

export default async function BoardDetailPage({ params }: { params: { id: string } }) {
  const postId = Number.parseInt(params.id)

  if (isNaN(postId)) {
    notFound()
  }

  const post = await getBoardPost(postId)

  if (!post) {
    notFound()
  }

  const attachments = await getBoardAttachments(postId)
  const isAdmin = await isAuthenticated()

  return (
    <div className="container mx-auto px-5 py-8">
      <div className="bg-white rounded-lg shadow-lg p-8">
        {/* 제목 영역 */}
        <div className="border-b-2 border-[#4a72a9] pb-4 mb-6">
          <div className="flex items-center gap-3 mb-2">
            {post.is_notice && (
              <span className="bg-[#ff6b35] text-white text-sm px-3 py-1 rounded font-medium">공지</span>
            )}
            <h1 className="text-2xl font-bold text-gray-800">{post.title}</h1>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-600 mt-3">
            <span>작성자: {post.author}</span>
            <span>|</span>
            <span>작성일: {new Date(post.created_at).toLocaleDateString("ko-KR")}</span>
            <span>|</span>
            <span>조회: {post.views}</span>
          </div>
        </div>

        {/* 내용 영역 */}
        <div className="prose max-w-none mb-8">
          <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">{post.content}</div>
        </div>

        {attachments.length > 0 && (
          <div className="mb-8 p-4 bg-gray-50 rounded-lg">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">첨부파일</h3>
            <ul className="space-y-2">
              {attachments.map((attachment) => (
                <li key={attachment.id}>
                  <a
                    href={attachment.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#4a72a9] hover:underline flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    {attachment.filename}
                    <span className="text-xs text-gray-500">({(attachment.file_size / 1024).toFixed(1)} KB)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex justify-center gap-4 pt-6 border-t border-gray-200">
          <Link
            href="/scholarship/board"
            className="bg-[#4a72a9] text-white px-6 py-3 rounded-lg hover:bg-[#3a5a89] transition-colors"
          >
            목록으로
          </Link>
          {isAdmin && (
            <>
              <Link
                href={`/scholarship/admin/edit/${postId}`}
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
              >
                수정
              </Link>
              <DeleteButton postId={postId} />
            </>
          )}
        </div>
      </div>
    </div>
  )
}
