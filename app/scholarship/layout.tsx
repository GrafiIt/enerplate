import type { ReactNode } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"

export const metadata: Metadata = {
  title: "은산장학회",
  description: "재단법인 은산장학회 공식 웹사이트입니다. 장학사업을 통해 인재 육성에 기여하고 있습니다.",
  keywords: "은산장학회, 장학재단, 장학금,양재생",
}

export default function ScholarshipLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      {/* Header */}
      <header className="bg-gradient-to-r from-teal-600 to-teal-600 text-white shadow-md">
        <div className="container mx-auto px-5">
          <div className="flex items-center justify-between py-4 flex-wrap gap-4">
            <Link href="/scholarship" className="flex items-center gap-4">
              <div className="w-[60px] h-[60px] flex items-center justify-center">
                <Image
                  src="/images/design-mode/eunsan_logo_only.png"
                  alt="은산장학회 로고"
                  width={60}
                  height={60}
                  className="object-contain"
                  unoptimized
                />
              </div>
              <div className="text-2xl font-bold">재단법인 은산장학회</div>
            </Link>
            <div className="text-sm text-right">
              <div>Tel. 051-661-3361</div>
              <div>Fax. 051-980-0185</div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-sm shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-5">
          <ul className="flex justify-center gap-8 py-4 flex-wrap">
            <li>
              <Link
                href="/scholarship/introduction"
                className="text-[#4a72a9] font-medium px-4 py-2 rounded-full hover:bg-[#4a72a9] hover:text-white transition-all"
              >
                인사말/오시는길
              </Link>
            </li>
            <li>
              <Link
                href="/scholarship/support"
                className="text-[#4a72a9] font-medium px-4 py-2 rounded-full hover:bg-[#4a72a9] hover:text-white transition-all"
              >
                후원안내
              </Link>
            </li>
            <li>
              <Link
                href="/scholarship/board"
                className="text-[#4a72a9] font-medium px-4 py-2 rounded-full hover:bg-[#4a72a9] hover:text-white transition-all"
              >
                공지사항
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Main Content */}
      {children}

      {/* Footer */}
      <footer className="bg-[#2c3e50] text-white mt-12">
        <div className="container mx-auto px-5 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-4">
            <div>
              <h4 className="text-[#4a72a9] font-semibold mb-3">재단법인 은산장학회</h4>
              <p>이사장: 양재생</p>
            </div>
            <div>
              <h4 className="text-[#4a72a9] font-semibold mb-3">연락처</h4>
              <p>
                Tel. 051-661-3361
                <br />
                Fax. 051-980-0185
              </p>
            </div>
            <div>
              <h4 className="text-[#4a72a9] font-semibold mb-3">주소</h4>
              <p>
                (48930) 부산광역시 중구 해관로 65
                <br />
                은산빌딩 8층 (중앙동 4가)
              </p>
            </div>
          </div>
          <div className="border-t border-[#34495e] pt-4 text-center text-sm opacity-80">
            <p>Copyright ⓒ 재단법인 은산장학회 All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
