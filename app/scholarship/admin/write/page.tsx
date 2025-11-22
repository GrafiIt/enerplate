import { redirect } from "next/navigation"
import { isAuthenticated } from "@/lib/auth"
import BoardWriteForm from "./board-write-form"

export default async function WritePage() {
  const isAdmin = await isAuthenticated()

  if (!isAdmin) {
    redirect("/scholarship/admin/login")
  }

  return (
    <div className="container mx-auto px-5 py-8">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-[#4a72a9] mb-8 pb-4 border-b-2 border-[#4a72a9]">게시글 작성</h1>
        <BoardWriteForm />
      </div>
    </div>
  )
}
