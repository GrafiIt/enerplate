import { redirect } from "next/navigation"
import { checkVehicleAuthK } from "@/lib/vehicle-auth-k"
import VehicleHeader from "../vehicle-header"
import NewVehicleForm from "./new-vehicle-form"

export default async function NewVehiclePage() {
  const isAuthenticated = await checkVehicleAuthK()

  if (!isAuthenticated) {
    redirect("/drivermgm_k/login")
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <VehicleHeader />
      <main className="container mx-auto px-4 py-6">
        <NewVehicleForm />
      </main>
    </div>
  )
}
