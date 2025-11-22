"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Trash2, Edit } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { deleteVehicle, updateVehicleBasicInfo } from "../actions"

export default function VehicleDetailForm({ vehicle }: { vehicle: any }) {
  const router = useRouter()
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [showEditDialog, setShowEditDialog] = useState(false)
  const [deleteUsername, setDeleteUsername] = useState("")
  const [deletePassword, setDeletePassword] = useState("")
  const [editUsername, setEditUsername] = useState("")
  const [editPassword, setEditPassword] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({
    transporter: vehicle.transporter || "",
    driver_name: vehicle.driver_name || "",
    manufacturer: vehicle.manufacturer || "",
    release_date: vehicle.release_date || "",
    last_inspection_date: vehicle.last_inspection_date || "",
  })

  const handleDelete = async () => {
    if (deleteUsername !== "admin" || deletePassword !== "1024") {
      alert("아이디 또는 비밀번호가 올바르지 않습니다.")
      return
    }

    setIsDeleting(true)
    try {
      const result = await deleteVehicle(vehicle.vehicle_number)
      if (result.success) {
        alert("차량이 삭제되었습니다.")
        router.push("/drivermgm_k/vehicles")
      } else {
        alert("삭제 중 오류가 발생했습니다: " + result.error)
      }
    } catch (error) {
      alert("삭제 중 오류가 발생했습니다.")
    } finally {
      setIsDeleting(false)
      setShowDeleteDialog(false)
    }
  }

  const handleEdit = async () => {
    if (editUsername !== "admin" || editPassword !== "1024") {
      alert("아이디 또는 비밀번호가 올바르지 않습니다.")
      return
    }

    setIsEditing(true)
    try {
      const result = await updateVehicleBasicInfo(vehicle.vehicle_number, editData)
      if (result.success) {
        alert("차량 정보가 수정되었습니다.")
        setShowEditDialog(false)
        router.refresh()
      } else {
        alert("수정 중 오류가 발생했습니다: " + result.error)
      }
    } catch (error) {
      alert("수정 중 오류가 발생했습니다.")
    } finally {
      setIsEditing(false)
    }
  }

  const fuelEfficiency = vehicle.fuel_efficiency ? `${vehicle.fuel_efficiency.toFixed(2)} km/L` : "-"

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" onClick={() => router.back()}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              목록으로
            </Button>
            <CardTitle>차량 상세 정보 - {vehicle.vehicle_number}</CardTitle>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setEditData({
                  transporter: vehicle.transporter || "",
                  driver_name: vehicle.driver_name || "",
                  manufacturer: vehicle.manufacturer || "",
                  release_date: vehicle.release_date || "",
                  last_inspection_date: vehicle.last_inspection_date || "",
                })
                setShowEditDialog(true)
              }}
            >
              <Edit className="w-4 h-4 mr-2" />
              수정
            </Button>
            <Button variant="destructive" size="sm" onClick={() => setShowDeleteDialog(true)}>
              <Trash2 className="w-4 h-4 mr-2" />
              삭제
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <Label>Transporter</Label>
            <Input value={vehicle.transporter || ""} disabled className="bg-gray-50" />
          </div>
          <div>
            <Label>운전원</Label>
            <Input value={vehicle.driver_name || ""} disabled className="bg-gray-50" />
          </div>
          <div>
            <Label>제조사</Label>
            <Input value={vehicle.manufacturer || ""} disabled className="bg-gray-50" />
          </div>
          <div>
            <Label>차량출고일</Label>
            <Input type="date" value={vehicle.release_date || ""} disabled className="bg-gray-50" />
          </div>
          <div>
            <Label>총주행거리 (km)</Label>
            <Input value={vehicle.total_mileage?.toLocaleString() || ""} disabled className="bg-gray-50" />
          </div>
          <div>
            <Label>정기검사(최근)</Label>
            <div className="flex gap-2">
              <Input type="date" value={vehicle.last_inspection_date || ""} disabled className="bg-gray-50" />
              <Input value={vehicle.inspection_name || ""} disabled className="bg-gray-50" placeholder="검사명" />
            </div>
          </div>
          <div>
            <Label>정기검사결과</Label>
            <Input value={vehicle.inspection_result || "No"} disabled className="bg-gray-50" />
          </div>

          {/* 정비 항목들 */}
          <div className="col-span-full">
            <h3 className="text-lg font-semibold mb-4 mt-4">정비 항목 (최종 저장 값)</h3>
          </div>

          <div className="col-span-full md:col-span-1">
            <Label>연비</Label>
            <Input value={fuelEfficiency} disabled className="bg-gray-50" />
          </div>

          {[
            { label: "구리스", dateKey: "grease_date", mileageKey: "grease_mileage" },
            { label: "엔진오일", dateKey: "engine_oil_date", mileageKey: "engine_oil_mileage" },
            { label: "엔진오일 필터", dateKey: "engine_oil_filter_date", mileageKey: "engine_oil_filter_mileage" },
            { label: "미션오일", dateKey: "mission_oil_date", mileageKey: "mission_oil_mileage" },
            { label: "경유필터", dateKey: "diesel_filter_date", mileageKey: "diesel_filter_mileage" },
            { label: "데후오일", dateKey: "defu_oil_date", mileageKey: "defu_oil_mileage" },
            { label: "파워오일", dateKey: "power_oil_date", mileageKey: "power_oil_mileage" },
            { label: "에어드라이어", dateKey: "air_dryer_date", dateOnly: true },
            { label: "드라이필터", dateKey: "dry_filter_date", mileageKey: "dry_filter_mileage" },
            { label: "수분분리기", dateKey: "water_separator_date", mileageKey: "water_separator_mileage" },
            { label: "라이닝", dateKey: "lining_date", dateOnly: true },
            { label: "타이어", dateKey: "tire_date", mileageKey: "tire_mileage" },
            { label: "배터리", dateKey: "battery_date", mileageKey: "battery_mileage" },
            { label: "에어탱크", dateKey: "air_tank_date", dateOnly: true },
            { label: "축베어링", dateKey: "axle_bearing_date", dateOnly: true },
            { label: "PTO조인트", dateKey: "pto_joint_date", dateOnly: true },
            { label: "PTO펌프", dateKey: "pto_pump_date", dateOnly: true },
            { label: "히터", dateKey: "heater_date", dateOnly: true },
          ].map((item) => (
            <div key={item.label} className="col-span-full md:col-span-1">
              <Label>{item.label}</Label>
              {item.dateOnly ? (
                <Input type="date" value={vehicle[item.dateKey] || ""} disabled className="bg-gray-50" />
              ) : (
                <div className="flex gap-2">
                  <Input type="date" value={vehicle[item.dateKey] || ""} disabled className="bg-gray-50" />
                  <Input value={vehicle[item.mileageKey]?.toLocaleString() || ""} disabled className="bg-gray-50" />
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>

      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>차량 삭제</DialogTitle>
            <DialogDescription>
              해당 차량의 모든 이력이 삭제됩니다. 그래도 삭제하겠습니까?
              <br />
              삭제하려면 로그인 정보를 입력하세요.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="delete_username">아이디</Label>
              <Input
                id="delete_username"
                value={deleteUsername}
                onChange={(e) => setDeleteUsername(e.target.value)}
                placeholder="admin"
              />
            </div>
            <div>
              <Label htmlFor="delete_password">비밀번호</Label>
              <Input
                id="delete_password"
                type="password"
                value={deletePassword}
                onChange={(e) => setDeletePassword(e.target.value)}
                placeholder="1024"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              취소
            </Button>
            <Button variant="destructive" onClick={handleDelete} disabled={isDeleting}>
              {isDeleting ? "삭제 중..." : "삭제"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>차량 기본 정보 수정</DialogTitle>
            <DialogDescription>수정하려면 로그인 정보를 입력하세요.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit_transporter">Transporter</Label>
                <Input
                  id="edit_transporter"
                  value={editData.transporter}
                  onChange={(e) => setEditData({ ...editData, transporter: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit_driver_name">운전원</Label>
                <Input
                  id="edit_driver_name"
                  value={editData.driver_name}
                  onChange={(e) => setEditData({ ...editData, driver_name: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit_manufacturer">제조사</Label>
                <Input
                  id="edit_manufacturer"
                  value={editData.manufacturer}
                  onChange={(e) => setEditData({ ...editData, manufacturer: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit_release_date">차량출고일</Label>
                <Input
                  id="edit_release_date"
                  type="date"
                  value={editData.release_date}
                  onChange={(e) => setEditData({ ...editData, release_date: e.target.value })}
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="edit_last_inspection_date">정기검사(최근)</Label>
                <Input
                  id="edit_last_inspection_date"
                  type="date"
                  value={editData.last_inspection_date}
                  onChange={(e) => setEditData({ ...editData, last_inspection_date: e.target.value })}
                />
              </div>
            </div>
            <div className="border-t pt-4">
              <h4 className="font-semibold mb-2">로그인 정보</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit_username">아이디</Label>
                  <Input
                    id="edit_username"
                    value={editUsername}
                    onChange={(e) => setEditUsername(e.target.value)}
                    placeholder="admin"
                  />
                </div>
                <div>
                  <Label htmlFor="edit_password">비밀번호</Label>
                  <Input
                    id="edit_password"
                    type="password"
                    value={editPassword}
                    onChange={(e) => setEditPassword(e.target.value)}
                    placeholder="1024"
                  />
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>
              취소
            </Button>
            <Button onClick={handleEdit} disabled={isEditing}>
              {isEditing ? "수정 중..." : "수정"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  )
}
