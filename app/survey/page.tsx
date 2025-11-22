"use client"

import { useState } from "react"
import Link from "next/link"
import { submitVote, getResults } from "./actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ArrowLeft } from "lucide-react"

interface SurveyResult {
  agree: number
  disagree: number
}

export default function SurveyPage() {
  const [name, setName] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState("")
  const [results, setResults] = useState<SurveyResult | null>(null)
  const [isResultsOpen, setIsResultsOpen] = useState(false)

  const handleVote = async (voteType: "agree" | "disagree") => {
    if (!name.trim()) {
      setMessage("이름을 입력해주세요.")
      return
    }

    setIsSubmitting(true)
    setMessage("")

    const result = await submitVote(name, voteType)

    if (result.success) {
      setMessage(result.message)
      setName("")
    } else {
      setMessage(result.message)
    }

    setIsSubmitting(false)
  }

  const fetchResults = async () => {
    const result = await getResults()

    if (result.success) {
      setResults({
        agree: result.agree,
        disagree: result.disagree,
      })
      setIsResultsOpen(true)
    } else {
      setMessage("결과 조회 중 오류가 발생했습니다.")
    }
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-2xl mx-auto space-y-8">
        {/* 뒤로가기 버튼 */}
        <Link href="/">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            메인으로 돌아가기
          </Button>
        </Link>

        {/* 헤더 */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-foreground">직원 여론조사</h1>
          <p className="text-lg text-muted-foreground">아래 내용에 대한 의견을 투표해주세요</p>
        </div>

        {/* 여론조사 내용 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl text-center">여론조사 내용</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-muted p-6 rounded-lg">
              <p className="text-lg text-center leading-relaxed">
                영업사원이 사외에서 거래처의 간략한 정보를 휴대폰으로 조회하는 앱을 제작하는 것에 대해 어떻게
                생각하십니까?
                <br />
                조회 가능 정보 : 사업자번호, 주소, 업체 담당자 정보, 배정된 영업사원 (총4 가지)
              </p>
            </div>
          </CardContent>
        </Card>

        {/* 투표 폼 */}
        <Card>
          <CardHeader>
            <CardTitle>투표하기</CardTitle>
            <CardDescription>아래 이름을 입력하고 찬성 또는 반대를 선택해주세요</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">이름</Label>
              <Input
                id="name"
                type="text"
                placeholder="이름을 입력하세요"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={isSubmitting}
              />
            </div>

            <div className="flex gap-4 justify-center">
              <Button
                onClick={() => handleVote("agree")}
                disabled={isSubmitting}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg"
              >
                {isSubmitting ? "투표 중..." : "찬성"}
              </Button>
              <Button
                onClick={() => handleVote("disagree")}
                disabled={isSubmitting}
                variant="destructive"
                className="px-8 py-3 text-lg"
              >
                {isSubmitting ? "투표 중..." : "반대"}
              </Button>
            </div>

            {message && (
              <div
                className={`text-center p-3 rounded-lg ${
                  message.includes("완료")
                    ? "bg-primary/20 text-primary border border-primary/30"
                    : "bg-destructive/20 text-destructive border border-destructive/30"
                }`}
              >
                {message}
              </div>
            )}
          </CardContent>
        </Card>

        {/* 결과 보기 버튼 */}
        <div className="text-center">
          <Dialog open={isResultsOpen} onOpenChange={setIsResultsOpen}>
            <DialogTrigger asChild>
              <Button onClick={fetchResults} variant="outline" size="lg" className="px-8 py-3 text-lg bg-transparent">
                결과 보기
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="text-2xl text-center">투표 결과</DialogTitle>
                <DialogDescription className="text-center">현재까지의 투표 결과입니다</DialogDescription>
              </DialogHeader>
              {results && (
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-primary/20 rounded-lg border border-primary/30">
                      <div className="text-3xl font-bold text-primary">{results.agree}</div>
                      <div className="text-foreground font-medium">찬성</div>
                    </div>
                    <div className="text-center p-4 bg-destructive/20 rounded-lg border border-destructive/30">
                      <div className="text-3xl font-bold text-destructive">{results.disagree}</div>
                      <div className="text-foreground font-medium">반대</div>
                    </div>
                  </div>
                  <div className="text-center text-muted-foreground">
                    총 투표수: {results.agree + results.disagree}명
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  )
}
