"use client"

import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

interface Vehicle {
  id: number
  transporter: string
  driver_name: string
  vehicle_number: string
  manufacturer: string
  release_date: string
  vehicle_age: number
  total_mileage: number
  last_inspection_date: string
  inspection_result: string
  grease_date: string
  grease_mileage: number
  engine_oil_date: string
  engine_oil_mileage: number
  engine_oil_filter_date: string
  engine_oil_filter_mileage: number
  mission_oil_date: string
  mission_oil_mileage: number
  diesel_filter_date: string
  diesel_filter_mileage: number
  defu_oil_date: string
  defu_oil_mileage: number
  power_oil_mileage: number
  air_dryer_date: string
  dry_filter_mileage: number
  water_separator_mileage: number
  lining_date: string
  tire_date: string
  tire_mileage: number
  battery_date: string
  battery_mileage: number
  air_tank_date: string
  axle_bearing_date: string
  pto_joint_date: string
  pto_pump_date: string
  heater_date: string
}

export default function VehicleList({ vehicles }: { vehicles: Vehicle[] }) {
  return (
    <Card className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">차량 목록</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            차량 번호를 클릭하면 상세 정보를 확인할 수 있습니다
          </p>
        </div>
        <Link href="/drivermgm_k/vehicles/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            신규 등록
          </Button>
        </Link>
      </div>

      <div
        className="overflow-x-auto scrollbar-visible"
        style={{
          scrollbarWidth: "auto",
          scrollbarColor: "#3b82f6 #e5e7eb",
        }}
      >
        <style jsx>{`
          .scrollbar-visible::-webkit-scrollbar {
            height: 12px;
            display: block;
          }
          .scrollbar-visible::-webkit-scrollbar-track {
            background: #e5e7eb;
            border-radius: 6px;
          }
          .scrollbar-visible::-webkit-scrollbar-thumb {
            background: #3b82f6;
            border-radius: 6px;
            border: 2px solid #e5e7eb;
          }
          .scrollbar-visible::-webkit-scrollbar-thumb:hover {
            background: #2563eb;
          }
        `}</style>
        <table className="w-full text-sm">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">Transporter</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">운전원</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">차량번호</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">제조사</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">차량출고일</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">차량연식</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">총주행거리</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">정기검사(최근)</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">정기검사결과</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">구리스</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">엔진오일</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">엔진오일 필터</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">미션오일</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">경유필터</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">데후오일</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">파워오일</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">에어드라이어</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">드라이필터</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">수분분리기</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">라이닝</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">타이어</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">배터리</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">에어탱크</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">축베어링</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">PTO조인트</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">PTO펌프</th>
              <th className="px-4 py-3 text-left font-semibold whitespace-nowrap">히터</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {vehicles.map((vehicle) => (
              <tr key={vehicle.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <td className="px-4 py-3 whitespace-nowrap">{vehicle.transporter}</td>
                <td className="px-4 py-3 whitespace-nowrap">{vehicle.driver_name}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <Link
                    href={`/drivermgm_k/vehicles/${vehicle.vehicle_number}`}
                    className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
                  >
                    {vehicle.vehicle_number}
                  </Link>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">{vehicle.manufacturer}</td>
                <td className="px-4 py-3 whitespace-nowrap">{vehicle.release_date}</td>
                <td className="px-4 py-3 whitespace-nowrap">{vehicle.vehicle_age}</td>
                <td className="px-4 py-3 whitespace-nowrap">{vehicle.total_mileage?.toLocaleString()}</td>
                <td className="px-4 py-3 whitespace-nowrap">{vehicle.last_inspection_date}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      vehicle.inspection_result === "Pass"
                        ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                        : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                    }`}
                  >
                    {vehicle.inspection_result}
                  </span>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="text-xs">
                    <div>{vehicle.grease_date}</div>
                    <div className="text-gray-500">{vehicle.grease_mileage?.toLocaleString()}</div>
                  </div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="text-xs">
                    <div>{vehicle.engine_oil_date}</div>
                    <div className="text-gray-500">{vehicle.engine_oil_mileage?.toLocaleString()}</div>
                  </div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="text-xs">
                    <div>{vehicle.engine_oil_filter_date}</div>
                    <div className="text-gray-500">{vehicle.engine_oil_filter_mileage?.toLocaleString()}</div>
                  </div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="text-xs">
                    <div>{vehicle.mission_oil_date}</div>
                    <div className="text-gray-500">{vehicle.mission_oil_mileage?.toLocaleString()}</div>
                  </div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="text-xs">
                    <div>{vehicle.diesel_filter_date}</div>
                    <div className="text-gray-500">{vehicle.diesel_filter_mileage?.toLocaleString()}</div>
                  </div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="text-xs">
                    <div>{vehicle.defu_oil_date}</div>
                    <div className="text-gray-500">{vehicle.defu_oil_mileage?.toLocaleString()}</div>
                  </div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="text-xs text-gray-500">{vehicle.power_oil_mileage?.toLocaleString()}</div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="text-xs">{vehicle.air_dryer_date}</div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="text-xs text-gray-500">{vehicle.dry_filter_mileage?.toLocaleString()}</div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="text-xs text-gray-500">{vehicle.water_separator_mileage?.toLocaleString()}</div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="text-xs">{vehicle.lining_date}</div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="text-xs">
                    <div>{vehicle.tire_date}</div>
                    <div className="text-gray-500">{vehicle.tire_mileage?.toLocaleString()}</div>
                  </div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="text-xs">
                    <div>{vehicle.battery_date}</div>
                    <div className="text-gray-500">{vehicle.battery_mileage?.toLocaleString()}</div>
                  </div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="text-xs">{vehicle.air_tank_date}</div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="text-xs">{vehicle.axle_bearing_date}</div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="text-xs">{vehicle.pto_joint_date}</div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="text-xs">{vehicle.pto_pump_date}</div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="text-xs">{vehicle.heater_date}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {vehicles.length === 0 && (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">등록된 차량이 없습니다.</div>
      )}
    </Card>
  )
}
