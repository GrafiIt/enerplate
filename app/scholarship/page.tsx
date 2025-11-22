import Link from "next/link"
import { Card } from "@/components/ui/card"

export default function ScholarshipHomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#4a72a9] to-[#6384b6] text-white py-16 text-center">
        <div className="container mx-auto px-5">
          <h1 className="text-5xl font-bold mb-4">미래를 여는 교육의 힘</h1>
          <p className="text-xl opacity-90">재단법인 은산장학회가 꿈을 키우는 학생들을 응원합니다</p>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-5 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Content Area */}
          <div className="lg:col-span-2">
            <Card className="p-8 shadow-lg">
              <section id="introduction" className="mb-12">
                <h2 className="text-3xl font-bold text-[#4a72a9] mb-4">재단 소개</h2>
                <p className="text-lg leading-relaxed text-gray-700">
                  재단법인 은산장학회는 우수한 인재 양성과 교육 발전을 위해 설립된 비영리 재단법인입니다. 경제적
                  어려움으로 학업을 포기하는 학생들이 없도록 지속적인 장학사업을 펼치고 있으며, 지역사회 발전에 기여하는
                  인재 육성에 힘쓰고 있습니다.
                </p>
              </section>

              <section id="scholarship">
                <h2 className="text-3xl font-bold text-[#4a72a9] mb-6">장학사업</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { icon: "🎓", title: "학업우수 장학금" },
                    { icon: "💝", title: "저소득층 지원" },
                    { icon: "🌟", title: "특기자 장학금" },
                    { icon: "🔬", title: "비전 장학금" },
                  ].map((item) => (
                    <Card
                      key={item.title}
                      className="p-6 text-center bg-gradient-to-br from-gray-50 to-gray-100 hover:shadow-xl transition-all"
                    >
                      <div className="text-4xl mb-3">{item.icon}</div>
                      <h3 className="text-xl font-semibold text-[#4a72a9]">{item.title}</h3>
                    </Card>
                  ))}
                </div>
              </section>
            </Card>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Notice Board */}
            <Card className="p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-[#4a72a9]">
                <h3 className="text-xl font-semibold text-[#4a72a9]">📢 공지사항</h3>
                <Link href="/scholarship/board" className="text-[#ff6b35] text-sm hover:underline">
                  더보기 →
                </Link>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 py-2 border-b border-gray-200">
                  <Link href="/scholarship/board" className="flex-1 hover:text-[#4a72a9]">
                    8기 장학생 모집요강
                  </Link>
                  <span className="bg-[#ff6b35] text-white text-xs px-2 py-1 rounded-full font-medium">NEW</span>
                </li>
                <li className="py-2">
                  <Link href="/scholarship/board" className="hover:text-[#4a72a9]">
                    7기 장학생 선발결과
                  </Link>
                </li>
              </ul>
            </Card>

            {/* Quick Links */}
            <Card className="p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-[#4a72a9] mb-4">🔗 바로가기</h3>
              <div className="space-y-2">
                {[
                  { name: "국민권익위원회", url: "https://www.acrc.go.kr/" },
                  { name: "국세청", url: "https://www.nts.go.kr/" },
                  { name: "부산광역시", url: "https://www.busan.go.kr/" },
                ].map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-3 bg-gray-50 rounded-lg hover:bg-[#4a72a9] hover:text-white transition-all"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </Card>
          </aside>
        </div>
      </main>
    </>
  )
}
