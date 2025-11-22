"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from 'next/navigation'
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft } from 'lucide-react'
import Link from "next/link"
import { createVehicle } from "../actions"

export default function NewVehicleForm() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")

    const formData = new FormData(e.currentTarget)
    const result = await createVehicle(formData)

    if (result.success) {
      router.push("/drivermgm/vehicles")
      router.refresh()
    } else {
      setError(result.error || "차량 등록 중 오류가 발생했습니다.")
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="p-6 max-w-4xl mx-auto">
      <div className="mb-6 flex items-center gap-4">
        <Link href="/drivermgm/vehicles">
          <Button variant="ghost" size="sm" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            목록으로
          </Button>
        </Link>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">신규 차량 등록</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">새로운 차량 정보를 입력하세요</p>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-800 dark:text-red-200">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="transporter">Transporter *</Label>
            <Input id="transporter" name="transporter" required placeholder="휴먼로지텍(주)" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="driver_name">운전원 *</Label>
            <Input id="driver_name" name="driver_name" required placeholder="홍길동" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="vehicle_number">차량번호 *</Label>
            <Input id="vehicle_number" name="vehicle_number" required placeholder="부산94아2326" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="manufacturer">제조사 *</Label>
            <Select name="manufacturer" required>
              <SelectTrigger>
                <SelectValue placeholder="제조사 선택" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="HYUNDAI">HYUNDAI</SelectItem>
                <SelectItem value="DAEWOO">DAEWOO</SelectItem>
                <SelectItem value="VOLVO">VOLVO</SelectItem>
                <SelectItem value="기타">기타</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="release_date">차량출고일 *</Label>
            <Input id="release_date" name="release_date" type="date" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="vehicle_age">차량연식</Label>
            <Input id="vehicle_age" name="vehicle_age" type="number" step="0.1" placeholder="8.0" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="total_mileage">총주행거리 (km)</Label>
            <Input id="total_mileage" name="total_mileage" type="number" placeholder="100000" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="last_inspection_date">정기검사(최근)</Label>
            <Input id="last_inspection_date" name="last_inspection_date" type="date" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="inspection_result">정기검사결과</Label>
            <Select name="inspection_result">
              <SelectTrigger>
                <SelectValue placeholder="검사 결과 선택" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Pass">Pass</SelectItem>
                <SelectItem value="No">No</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="border-t pt-6">
          <h3 className="text-lg font-semibold mb-4">정비 항목 (선택사항)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="grease_date">구리스 - 날짜</Label>
              <Input id="grease_date" name="grease_date" type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="grease_mileage">구리스 - 주행거리 (km)</Label>
              <Input id="grease_mileage" name="grease_mileage" type="number" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="engine_oil_date">엔진오일 - 날짜</Label>
              <Input id="engine_oil_date" name="engine_oil_date" type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="engine_oil_mileage">엔진오일 - 주행거리 (km)</Label>
              <Input id="engine_oil_mileage" name="engine_oil_mileage" type="number" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="power_oil_mileage">파워오일 - 주행거리 (km)</Label>
              <Input id="power_oil_mileage" name="power_oil_mileage" type="number" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="air_dryer_date">에어드라이어 - 날짜</Label>
              <Input id="air_dryer_date" name="air_dryer_date" type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dry_filter_mileage">드라이필터 - 주행거리 (km)</Label>
              <Input id="dry_filter_mileage" name="dry_filter_mileage" type="number" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="water_separator_mileage">수분분리기 - 주행거리 (km)</Label>
              <Input id="water_separator_mileage" name="water_separator_mileage" type="number" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="lining_date">라이닝 - 날짜</Label>
              <Input id="lining_date" name="lining_date" type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="battery_date">배터리 - 날짜</Label>
              <Input id="battery_date" name="battery_date" type="date" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="air_tank_date">에어탱크 - 날짜</Label>
              <Input id="air_tank_date" name="air_tank_date" type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="axle_bearing_date">축베어링 - 날짜</Label>
              <Input id="axle_bearing_date" name="axle_bearing_date" type="date" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pto_joint_date">PTO조인트 - 날짜</Label>
              <Input id="pto_joint_date" name="pto_joint_date" type="date" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pto_pump_date">PTO펌프 - 날짜</Label>
              <Input id="pto_pump_date" name="pto_pump_date" type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="heater_date">히터 - 날짜</Label>
              <Input id="heater_date" name="heater_date" type="date" />
            </div>
          </div>
        </div>

        <div className="flex gap-4 justify-end pt-4 border-t">
          <Link href="/drivermgm/vehicles">
            <Button type="button" variant="outline" disabled={isSubmitting}>
              취소
            </Button>
          </Link>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "등록 중..." : "등록"}
          </Button>
        </div>
      </form>
    </Card>
  )
}
