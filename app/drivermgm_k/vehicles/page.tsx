import { redirect } from "next/navigation"
import { checkVehicleAuth } from "@/lib/vehicle-auth-k"
import { getVehicles } from "./actions"
import VehicleList from "./vehicle-list"
import VehicleHeader from "./vehicle-header"

export default async function VehiclesPage() {
  const isAuthenticated = await checkVehicleAuth()

  if (!isAuthenticated) {
    redirect("/drivermgm_k/login")
  }

  const vehicles = await getVehicles()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <VehicleHeader />
      <main className="container mx-auto px-4 py-6">
        <VehicleList vehicles={vehicles} />
      </main>
    </div>
  )
}
