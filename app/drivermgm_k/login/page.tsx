import { redirect } from "next/navigation"
import { checkVehicleAuth } from "@/lib/vehicle-auth-k"
import VehicleLoginForm from "./vehicle-login-form"

export default async function VehicleLoginPage() {
  const isAuthenticated = await checkVehicleAuth()

  if (isAuthenticated) {
    redirect("/drivermgm_k/vehicles")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">차량관리시스템</h1>
            <p className="text-gray-600 dark:text-gray-400">관리자 로그인이 필요합니다</p>
          </div>

          <VehicleLoginForm />
        </div>
      </div>
    </div>
  )
}
