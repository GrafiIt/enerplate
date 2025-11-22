import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Calendar, Users, Package, BarChart3, MessageSquare, Settings, ClipboardList } from "lucide-react"

const utilities = [
  {
    title: "설문조사",
    description: "직원 및 고객 의견을 수집하고 분석합니다",
    icon: ClipboardList,
    href: "/survey",
    features: ["실시간 투표", "결과 분석", "익명 투표 지원"],
  },
  {
    title: "은산장학회",
    description: "재단법인 은산장학회 공식 웹사이트",
    icon: FileText,
    href: "/scholarship",
    features: ["장학사업 안내", "공지사항", "후원 안내"],
  },
  {
    title: "차량관리시스템(휴먼)",
    description: "회사 소유 차량을 체계적인 관리 시스템",
    icon: Calendar,
    href: "/drivermgm",
    features: ["차량상태 확인", "고장/수리내역", "정비스케줄관리"],
  },
  {
    title: "에너플레이트 재택근무",
    description: "원격지 근무 시스템",
    icon: Users,
    href: "/enerplate2",
    features: ["Axgate", "보안 접속 시스템", "보안 통신"],
  },
  {
    title: "차량관리시스템(극동)",
    description: "회사 소유 차량을 체계적인 관리 시스템",
    icon: Package,
    href: "/drivermgm_k",
    features: ["차량상태 확인", "수리내역", "고장내역"],
  },
  {
    title: "보고서",
    description: "다양한 비즈니스 데이터를 시각화합니다",
    icon: BarChart3,
    href: "#",
    features: ["차트 생성", "데이터 분석", "PDF 내보내기"],
  },
  {
    title: "메시징",
    description: "팀원들과 실시간으로 소통합니다",
    icon: MessageSquare,
    href: "#",
    features: ["실시간 채팅", "파일 공유", "그룹 채팅"],
  },
  {
    title: "설정",
    description: "시스템 설정과 권한을 관리합니다",
    icon: Settings,
    href: "#",
    features: ["사용자 권한", "알림 설정", "보안 설정"],
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Business Utilities</h1>
              <p className="text-sm text-muted-foreground">고객을 위한 통합 비즈니스 도구</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="mb-12 text-center space-y-4">
          <h2 className="text-4xl font-bold text-foreground">유틸리티 메뉴</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            비즈니스 운영에 필요한 다양한 도구들을 한 곳에서 관리하세요
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {utilities.map((utility) => {
            const Icon = utility.icon
            return (
              <Link key={utility.title} href={utility.href}>
                <Card className="h-full transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/20 group cursor-pointer">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {utility.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">{utility.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {utility.features.map((feature) => (
                        <li key={feature} className="flex items-center text-sm text-muted-foreground">
                          <span className="mr-2 text-primary">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-20">
        <div className="container mx-auto px-6 py-8">
          <p className="text-center text-sm text-muted-foreground">© 2025 Business Utilities. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
