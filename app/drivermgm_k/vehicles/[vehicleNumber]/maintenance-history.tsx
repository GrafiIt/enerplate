"use client"

import type React from "react"
import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Search } from "lucide-react"
import { addVehicleFieldUpdate, addRefuelingRecord, addInspectionRecord } from "../actions"

const VEHICLE_FIELDS = [
  { value: "grease", label: "구리스", type: "both" },
  { value: "diesel_filter", label: "경유필터", type: "both" },
  { value: "dry_filter", label: "드라이필터", type: "both" },
  { value: "lining", label: "라이닝", type: "date" },
  { value: "mission_oil", label: "미션오일", type: "both" },
  { value: "battery", label: "배터리", type: "both" },
  { value: "water_separator", label: "수분분리기", type: "both" },
  { value: "axle_bearing", label: "축베어링", type: "date" },
  { value: "tire", label: "타이어", type: "both" },
  { value: "power_oil", label: "파워오일", type: "both" },
  { value: "heater", label: "히터", type: "date" },
  { value: "air_tank", label: "에어탱크", type: "date" },
  { value: "air_dryer", label: "에어드라이어", type: "date" },
  { value: "engine_oil", label: "엔진오일", type: "both" },
  { value: "engine_oil_filter", label: "엔진오일 필터", type: "both" },
  { value: "defu_oil", label: "데후오일", type: "both" },
  { value: "pto_joint", label: "PTO조인트", type: "date" },
  { value: "pto_pump", label: "PTO펌프", type: "date" },
  { value: "refueling", label: "주유", type: "refueling" },
  { value: "inspection", label: "정기점검", type: "inspection" },
].sort((a, b) => a.label.localeCompare(b.label, "ko"))

interface MaintenanceRecord {
  id: number
  maintenance_date: string
  field_name: string
  field_label: string
  date_value: string | null
  mileage_value: number | null
  text_value: string | null
}

export default function MaintenanceHistory({
  vehicleId,
  vehicleNumber,
  vehicle,
  records,
}: {
  vehicleId: number
  vehicleNumber: string
  vehicle: any
  records: MaintenanceRecord[]
}) {
  const router = useRouter()
  const [isAdding, setIsAdding] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [selectedField, setSelectedField] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [filterField, setFilterField] = useState("all")
  const [filterPeriod, setFilterPeriod] = useState("all")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")

  const filteredFields = useMemo(() => {
    if (!searchQuery) return VEHICLE_FIELDS
    return VEHICLE_FIELDS.filter((field) => field.label.toLowerCase().includes(searchQuery.toLowerCase()))
  }, [searchQuery])

  const selectedFieldConfig = VEHICLE_FIELDS.find((f) => f.value === selectedField)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)
    const currentTotalMileage = vehicle.total_mileage || 0

    if (selectedField === "refueling") {
      const refuelMileage = formData.get("mileage")
      if (refuelMileage) {
        const inputMileage = Number(refuelMileage)
        if (inputMileage < currentTotalMileage) {
          alert(`현재 총 주행거리(${currentTotalMileage.toLocaleString()} km) 보다 작습니다.`)
          return
        }
      }
    } else {
      const mileageValue = formData.get("mileage_value")
      if (mileageValue && selectedFieldConfig) {
        const inputMileage = Number(mileageValue)
        const fieldMileageKey = `${selectedField}_mileage`
        const currentFieldMileage = vehicle[fieldMileageKey] || 0

        if (currentFieldMileage > 0 && inputMileage < currentFieldMileage) {
          alert(
            `${selectedFieldConfig.label}의 기존 주행거리(${currentFieldMileage.toLocaleString()} km) 보다 작습니다.`,
          )
          return
        }
      }
    }

    setIsSaving(true)

    formData.append("vehicle_id", vehicleId.toString())
    formData.append("field_name", selectedField)
    formData.append("field_label", selectedFieldConfig?.label || "")

    try {
      let result
      if (selectedField === "refueling") {
        result = await addRefuelingRecord(formData)
      } else if (selectedField === "inspection") {
        result = await addInspectionRecord(formData)
      } else {
        result = await addVehicleFieldUpdate(formData)
      }

      if (result.success) {
        setIsAdding(false)
        setSelectedField("")
        setSearchQuery("")

        setTimeout(() => {
          router.refresh()
        }, 500)
      } else {
        alert(result.error || "저장 중 오류가 발생했습니다.")
      }
    } catch (error) {
      console.error("[v0] Error saving maintenance record:", error)
      alert("저장 중 오류가 발생했습니다.")
    } finally {
      setIsSaving(false)
    }
  }

  const filteredRecords = records.filter((record) => {
    if (filterField !== "all" && record.field_name !== filterField) {
      return false
    }

    if (filterPeriod !== "all" && record.maintenance_date) {
      const recordDate = new Date(record.maintenance_date)
      const now = new Date()

      if (filterPeriod === "year") {
        const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate())
        if (recordDate < oneYearAgo) return false
      } else if (filterPeriod === "month") {
        const oneMonthAgo = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate())
        if (recordDate < oneMonthAgo) return false
      } else if (filterPeriod === "custom") {
        if (startDate && recordDate < new Date(startDate)) return false
        if (endDate && recordDate > new Date(endDate)) return false
      }
    }

    return true
  })

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>정비 이력</CardTitle>
          <Button onClick={() => setIsAdding(!isAdding)}>
            <Plus className="w-4 h-4 mr-2" />
            {isAdding ? "취소" : "이력 추가"}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isAdding && (
          <form onSubmit={handleSubmit} className="mb-6 p-4 border rounded-lg space-y-4 bg-blue-50 dark:bg-blue-950/20">
            {/* ... existing form content ... */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="maintenance_date">입력 일자 *</Label>
                <Input type="date" id="maintenance_date" name="maintenance_date" required />
              </div>
              <div>
                <Label htmlFor="field_select">변경할 컬럼 선택 *</Label>
                <div className="space-y-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="컬럼 검색..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                  <Select value={selectedField} onValueChange={setSelectedField} required>
                    <SelectTrigger>
                      <SelectValue placeholder="컬럼을 선택하세요" />
                    </SelectTrigger>
                    <SelectContent>
                      {filteredFields.map((field) => (
                        <SelectItem key={field.value} value={field.value}>
                          {field.label}
                        </SelectItem>
                      ))}
                      {filteredFields.length === 0 && (
                        <div className="px-2 py-6 text-center text-sm text-gray-500">검색 결과가 없습니다</div>
                      )}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* ... existing field-specific inputs ... */}
            </div>
            <div className="flex justify-end">
              <Button type="submit" disabled={isSaving || !selectedField}>
                {isSaving ? "저장 중..." : "저장"}
              </Button>
            </div>
          </form>
        )}

        {/* ... existing search and records table ... */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 dark:bg-gray-800">
              <tr>
                <th className="px-4 py-3 text-left font-semibold">입력 일자</th>
                <th className="px-4 py-3 text-left font-semibold">변경 컬럼</th>
                <th className="px-4 py-3 text-left font-semibold">정비실행일</th>
                <th className="px-4 py-3 text-left font-semibold">주행거리 (km)</th>
                <th className="px-4 py-3 text-left font-semibold">텍스트 값</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <td className="px-4 py-3 whitespace-nowrap">{record.maintenance_date}</td>
                  <td className="px-4 py-3 whitespace-nowrap font-medium">{record.field_label}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{record.date_value || "-"}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{record.mileage_value?.toLocaleString() || "-"}</td>
                  <td className="px-4 py-3">{record.text_value || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredRecords.length === 0 && (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            {filterField !== "all" || filterPeriod !== "all"
              ? "검색 조건에 맞는 이력이 없습니다."
              : "등록된 정비 이력이 없습니다."}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
