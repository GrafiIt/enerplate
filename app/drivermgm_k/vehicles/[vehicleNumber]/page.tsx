import { redirect, notFound } from "next/navigation"
import { checkVehicleAuthK } from "@/lib/vehicle-auth-k"
import { getVehicleByNumber, getMaintenanceRecords } from "../actions"
import VehicleHeader from "../vehicle-header"
import VehicleDetailForm from "./vehicle-detail-form"
import MaintenanceHistory from "./maintenance-history"

export default async function VehicleDetailPage({
  params,
}: {
  params: Promise<{ vehicleNumber: string }>
}) {
  const isAuthenticated = await checkVehicleAuthK()

  if (!isAuthenticated) {
    redirect("/drivermgm_k/login")
  }

  const { vehicleNumber } = await params

  if (vehicleNumber === "new") {
    redirect("/drivermgm_k/vehicles/new")
  }

  const vehicle = await getVehicleByNumber(decodeURIComponent(vehicleNumber))

  if (!vehicle) {
    notFound()
  }

  const maintenanceRecords = await getMaintenanceRecords(vehicle.id)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <VehicleHeader />
      <main className="container mx-auto px-4 py-6 space-y-6">
        <VehicleDetailForm vehicle={vehicle} />
        <MaintenanceHistory
          vehicleId={vehicle.id}
          vehicleNumber={vehicle.vehicle_number}
          vehicle={vehicle}
          records={maintenanceRecords}
        />
      </main>
    </div>
  )
}
