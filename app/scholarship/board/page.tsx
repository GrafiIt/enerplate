import Link from "next/link"
import { getBoardPosts } from "./actions"
import { isAuthenticated, logout } from "@/lib/auth"

export default async function BoardPage() {
  const posts = await getBoardPosts()
  const isAdmin = await isAuthenticated()

  return (
    <div className="container mx-auto px-5 py-8">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex justify-between items-center mb-8 pb-4 border-b-2 border-[#4a72a9]">
          <h1 className="text-3xl font-bold text-[#4a72a9]">공지사항</h1>
          <div className="flex gap-2">
            {isAdmin ? (
              <>
                <Link
                  href="/scholarship/admin/write"
                  className="bg-[#4a72a9] text-white px-4 py-2 rounded-lg hover:bg-[#3a5a89] transition-colors"
                >
                  글쓰기
                </Link>
                <form action={logout}>
                  <button
                    type="submit"
                    className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                  >
                    로그아웃
                  </button>
                </form>
              </>
            ) : (
              <Link
                href="/scholarship/admin/login"
                className="bg-[#4a72a9] text-white px-4 py-2 rounded-lg hover:bg-[#3a5a89] transition-colors"
              >
                관리자 로그인
              </Link>
            )}
          </div>
        </div>

        {/* 게시판 테이블 */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#4a72a9] text-white">
                <th className="py-3 px-4 text-center border border-gray-300 w-[80px]">번호</th>
                <th className="py-3 px-4 text-center border border-gray-300">제목</th>
                <th className="py-3 px-4 text-center border border-gray-300 w-[120px]">작성자</th>
                <th className="py-3 px-4 text-center border border-gray-300 w-[120px]">작성일</th>
                <th className="py-3 px-4 text-center border border-gray-300 w-[80px]">조회</th>
              </tr>
            </thead>
            <tbody>
              {posts.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-gray-500 border border-gray-300">
                    등록된 게시글이 없습니다.
                  </td>
                </tr>
              ) : (
                posts.map((post, index) => (
                  <tr key={post.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 text-center border border-gray-300">{posts.length - index}</td>
                    <td className="py-3 px-4 border border-gray-300">
                      <Link
                        href={`/scholarship/board/${post.id}`}
                        className="text-gray-800 hover:text-[#4a72a9] hover:underline flex items-center gap-2"
                      >
                        {post.is_notice && (
                          <span className="bg-[#ff6b35] text-white text-xs px-2 py-1 rounded font-medium">공지</span>
                        )}
                        {post.title}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-center border border-gray-300 text-gray-600">{post.author}</td>
                    <td className="py-3 px-4 text-center border border-gray-300 text-gray-600">
                      {new Date(post.created_at).toLocaleDateString("ko-KR")}
                    </td>
                    <td className="py-3 px-4 text-center border border-gray-300 text-gray-600">{post.views}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* 목록으로 버튼 */}
        <div className="mt-8 text-center">
          <Link
            href="/scholarship"
            className="inline-block bg-[#4a72a9] text-white px-6 py-3 rounded-lg hover:bg-[#3a5a89] transition-colors"
          >
            홈으로 돌아가기
          </Link>
        </div>
      </div>
    </div>
  )
}
