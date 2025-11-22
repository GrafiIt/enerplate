import { redirect } from "next/navigation"
import { checkVehicleAuth } from "@/lib/vehicle-auth-k"

export default async function DriverManagementKPage() {
  const isAuthenticated = await checkVehicleAuth()

  if (!isAuthenticated) {
    redirect("/drivermgm_k/login")
  }

  redirect("/drivermgm_k/vehicles")
}
