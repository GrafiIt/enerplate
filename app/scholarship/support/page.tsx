import Image from "next/image"
import { Card } from "@/components/ui/card"

export default function SupportPage() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-5 py-3">
          <div className="flex items-center gap-2 text-sm">
            <a href="/scholarship" className="text-[#4a72a9] hover:underline">
              홈
            </a>
            <span className="text-gray-400">&gt;</span>
            <span>후원안내</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-5 py-8">
        <Card className="p-8 shadow-lg">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-[#4a72a9]">후원안내</h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <Image
              src="/images/design-mode/eunsan_shorlar_account.jpg"
              alt="후원안내"
              width={800}
              height={1000}
              className="w-full h-auto rounded-lg shadow-md"
            />
          </div>
        </Card>
      </main>
    </>
  )
}
