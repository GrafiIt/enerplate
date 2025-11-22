import { redirect } from "next/navigation"
import { checkVehicleAuthK } from "@/lib/vehicle-auth-k"
import VehicleHeader from "../vehicles/vehicle-header"
import UserManagement from "./user-management"
import { getVehicleUsers } from "./actions"

export default async function UsersPage() {
  const isAuthenticated = await checkVehicleAuthK()

  if (!isAuthenticated) {
    redirect("/drivermgm_k/login")
  }

  const users = await getVehicleUsers()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <VehicleHeader />
      <main className="container mx-auto px-4 py-8">
        <UserManagement initialUsers={users} />
      </main>
    </div>
  )
}
