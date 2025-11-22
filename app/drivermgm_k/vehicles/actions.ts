"use server"

import { createAdminClient } from "@/lib/supabase/server"

export async function getVehicles() {
  try {
    const supabase = await createAdminClient()

    if (!supabase || typeof supabase.from !== "function") {
      console.error("[v0] Invalid Supabase client returned")
      return []
    }

    const { data, error } = await supabase.from("vehicles_k").select("*").order("vehicle_number", { ascending: true })

    if (error) {
      console.error("[v0] Error fetching vehicles:", error)
      return []
    }

    return data || []
  } catch (error) {
    console.error("[v0] Error in getVehicles:", error)
    return []
  }
}

export async function getVehicleByNumber(vehicleNumber: string) {
  try {
    const supabase = await createAdminClient()

    if (!supabase || typeof supabase.from !== "function") {
      console.error("[v0] Invalid Supabase client returned")
      return null
    }

    const { data, error } = await supabase.from("vehicles_k").select("*").eq("vehicle_number", vehicleNumber).single()

    if (error) {
      console.error("[v0] Error fetching vehicle:", error)
      return null
    }

    return data
  } catch (error) {
    console.error("[v0] Error in getVehicleByNumber:", error)
    return null
  }
}

export async function getMaintenanceRecords(vehicleId: number) {
  try {
    const supabase = await createAdminClient()

    if (!supabase || typeof supabase.from !== "function") {
      console.error("[v0] Invalid Supabase client returned")
      return []
    }

    const { data, error } = await supabase
      .from("vehicle_field_history_k")
      .select("*")
      .eq("vehicle_id", vehicleId)
      .order("maintenance_date", { ascending: false })

    if (error) {
      console.error("[v0] Error fetching maintenance records:", error)
      return []
    }

    return data || []
  } catch (error) {
    console.error("[v0] Error in getMaintenanceRecords:", error)
    return []
  }
}

export async function updateVehicle(vehicleNumber: string, updates: any) {
  try {
    const supabase = await createAdminClient()

    if (!supabase || typeof supabase.from !== "function") {
      console.error("[v0] Invalid Supabase client returned")
      return { success: false, error: "데이터베이스 연결 오류" }
    }

    const { error } = await supabase
      .from("vehicles_k")
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq("vehicle_number", vehicleNumber)

    if (error) {
      console.error("[v0] Error updating vehicle:", error)
      return { success: false, error: error.message }
    }

    return { success: true }
  } catch (error) {
    console.error("[v0] Error in updateVehicle:", error)
    return { success: false, error: "차량 정보 업데이트 중 오류가 발생했습니다." }
  }
}

export async function createVehicle(formData: FormData) {
  try {
    const supabase = await createAdminClient()

    if (!supabase || typeof supabase.from !== "function") {
      console.error("[v0] Invalid Supabase client returned")
      return { success: false, error: "데이터베이스 연결 오류" }
    }

    const vehicleData = {
      transporter: formData.get("transporter") as string,
      driver_name: formData.get("driver_name") as string,
      vehicle_number: formData.get("vehicle_number") as string,
      manufacturer: formData.get("manufacturer") as string,
      release_date: formData.get("release_date") as string,
      vehicle_age: formData.get("vehicle_age") ? Number.parseFloat(formData.get("vehicle_age") as string) : null,
      total_mileage: formData.get("total_mileage") ? Number.parseInt(formData.get("total_mileage") as string) : 0,
      last_inspection_date: (formData.get("last_inspection_date") as string) || null,
      inspection_result: (formData.get("inspection_result") as string) || null,
    }

    const { error } = await supabase.from("vehicles_k").insert(vehicleData)

    if (error) {
      console.error("[v0] Error creating vehicle:", error)
      return { success: false, error: error.message }
    }

    return { success: true }
  } catch (error) {
    console.error("[v0] Error in createVehicle:", error)
    return { success: false, error: "차량 등록 중 오류가 발생했습니다." }
  }
}

export async function addVehicleFieldUpdate(formData: FormData) {
  try {
    const supabase = await createAdminClient()

    if (!supabase || typeof supabase.from !== "function") {
      console.error("[v0] Invalid Supabase client returned")
      return { success: false, error: "데이터베이스 연결 오류" }
    }

    const vehicleId = Number.parseInt(formData.get("vehicle_id") as string)
    const maintenanceDate = formData.get("maintenance_date") as string
    const fieldName = formData.get("field_name") as string
    const fieldLabel = formData.get("field_label") as string
    const dateValue = (formData.get("date_value") as string) || null
    const mileageValue = formData.get("mileage_value") ? Number.parseInt(formData.get("mileage_value") as string) : null
    const textValue = (formData.get("text_value") as string) || null

    const updates: any = {}
    if (dateValue) {
      updates[`${fieldName}_date`] = dateValue
    }
    if (mileageValue !== null) {
      updates[`${fieldName}_mileage`] = mileageValue
    }

    if (Object.keys(updates).length > 0) {
      const { error: updateError } = await supabase
        .from("vehicles_k")
        .update({
          ...updates,
          updated_at: new Date().toISOString(),
        })
        .eq("id", vehicleId)

      if (updateError) {
        console.error("[v0] Error updating vehicle:", updateError)
        return { success: false, error: updateError.message }
      }
    }

    const { error: historyError } = await supabase.from("vehicle_field_history_k").insert({
      vehicle_id: vehicleId,
      maintenance_date: maintenanceDate,
      field_name: fieldName,
      field_label: fieldLabel,
      date_value: dateValue,
      mileage_value: mileageValue,
      text_value: textValue,
    })

    if (historyError) {
      console.error("[v0] Error adding field history:", historyError)
    }

    return { success: true }
  } catch (error) {
    console.error("[v0] Error in addVehicleFieldUpdate:", error)
    return { success: false, error: "정비 이력 추가 중 오류가 발생했습니다." }
  }
}

export async function deleteVehicle(vehicleNumber: string) {
  try {
    const supabase = await createAdminClient()

    if (!supabase || typeof supabase.from !== "function") {
      console.error("[v0] Invalid Supabase client returned")
      return { success: false, error: "데이터베이스 연결 오류" }
    }

    const { error } = await supabase.from("vehicles_k").delete().eq("vehicle_number", vehicleNumber)

    if (error) {
      console.error("[v0] Error deleting vehicle:", error)
      return { success: false, error: error.message }
    }

    return { success: true }
  } catch (error) {
    console.error("[v0] Error in deleteVehicle:", error)
    return { success: false, error: "차량 삭제 중 오류가 발생했습니다." }
  }
}

export async function updateVehicleBasicInfo(vehicleNumber: string, updates: any) {
  try {
    const supabase = await createAdminClient()

    if (!supabase || typeof supabase.from !== "function") {
      console.error("[v0] Invalid Supabase client returned")
      return { success: false, error: "데이터베이스 연결 오류" }
    }

    const { error } = await supabase
      .from("vehicles_k")
      .update({
        transporter: updates.transporter,
        driver_name: updates.driver_name,
        manufacturer: updates.manufacturer,
        release_date: updates.release_date,
        last_inspection_date: updates.last_inspection_date,
        updated_at: new Date().toISOString(),
      })
      .eq("vehicle_number", vehicleNumber)

    if (error) {
      console.error("[v0] Error updating vehicle basic info:", error)
      return { success: false, error: error.message }
    }

    return { success: true }
  } catch (error) {
    console.error("[v0] Error in updateVehicleBasicInfo:", error)
    return { success: false, error: "차량 정보 업데이트 중 오류가 발생했습니다." }
  }
}

export async function addRefuelingRecord(formData: FormData) {
  try {
    const supabase = await createAdminClient()

    if (!supabase || typeof supabase.from !== "function") {
      console.error("[v0] Invalid Supabase client returned")
      return { success: false, error: "데이터베이스 연결 오류" }
    }

    const vehicleId = Number.parseInt(formData.get("vehicle_id") as string)
    const maintenanceDate = formData.get("maintenance_date") as string
    const refuelDate = formData.get("refuel_date") as string
    const mileage = Number.parseInt(formData.get("mileage") as string)
    const fuelAmount = Number.parseFloat(formData.get("fuel_amount") as string)
    const fuelCost = Number.parseInt(formData.get("fuel_cost") as string)

    console.log("[v0] Adding refueling record:", { vehicleId, refuelDate, mileage, fuelAmount, fuelCost })

    const { error: refuelError } = await supabase.from("refueling_history_k").insert({
      vehicle_id: vehicleId,
      refuel_date: refuelDate,
      mileage,
      fuel_amount: fuelAmount,
      fuel_cost: fuelCost,
      maintenance_date: maintenanceDate,
    })

    if (refuelError) {
      console.error("[v0] Error adding refueling record:", refuelError)
      return { success: false, error: refuelError.message }
    }

    const { data: vehicle } = await supabase.from("vehicles_k").select("total_mileage").eq("id", vehicleId).single()

    const previousMileage = vehicle?.total_mileage || 0
    const distance = mileage - previousMileage
    const efficiency = distance > 0 && fuelAmount > 0 ? distance / fuelAmount : 0

    const { error: updateError } = await supabase
      .from("vehicles_k")
      .update({
        total_mileage: mileage,
        last_refuel_date: refuelDate,
        last_refuel_mileage: mileage,
        fuel_efficiency: efficiency,
        updated_at: new Date().toISOString(),
      })
      .eq("id", vehicleId)

    if (updateError) {
      console.error("[v0] Error updating vehicle:", updateError)
      return { success: false, error: updateError.message }
    }

    const { error: historyError } = await supabase.from("vehicle_field_history_k").insert({
      vehicle_id: vehicleId,
      maintenance_date: maintenanceDate,
      field_name: "refueling",
      field_label: "주유",
      date_value: refuelDate,
      mileage_value: mileage,
      text_value: `${fuelAmount}L / ${fuelCost.toLocaleString()}원`,
    })

    if (historyError) {
      console.error("[v0] Error adding refueling to history:", historyError)
    }

    return { success: true }
  } catch (error) {
    console.error("[v0] Error in addRefuelingRecord:", error)
    return { success: false, error: "주유 기록 추가 중 오류가 발생했습니다." }
  }
}

export async function addInspectionRecord(formData: FormData) {
  try {
    const supabase = await createAdminClient()

    if (!supabase || typeof supabase.from !== "function") {
      console.error("[v0] Invalid Supabase client returned")
      return { success: false, error: "데이터베이스 연결 오류" }
    }

    const vehicleId = Number.parseInt(formData.get("vehicle_id") as string)
    const maintenanceDate = formData.get("maintenance_date") as string
    const inspectionDate = formData.get("inspection_date") as string
    const inspectionName = formData.get("inspection_name") as string
    const inspectionResult = (formData.get("inspection_result") as string) || "No"

    console.log("[v0] Adding inspection record:", { vehicleId, inspectionDate, inspectionName, inspectionResult })

    const { error: inspectionError } = await supabase.from("inspection_history_k").insert({
      vehicle_id: vehicleId,
      inspection_date: inspectionDate,
      inspection_name: inspectionName,
      inspection_result: inspectionResult,
      maintenance_date: maintenanceDate,
    })

    if (inspectionError) {
      console.error("[v0] Error adding inspection record:", inspectionError)
      return { success: false, error: inspectionError.message }
    }

    const { error: updateError } = await supabase
      .from("vehicles_k")
      .update({
        last_inspection_date: inspectionDate,
        inspection_name: inspectionName,
        inspection_result: inspectionResult,
        updated_at: new Date().toISOString(),
      })
      .eq("id", vehicleId)

    if (updateError) {
      console.error("[v0] Error updating vehicle:", updateError)
      return { success: false, error: updateError.message }
    }

    const { error: historyError } = await supabase.from("vehicle_field_history_k").insert({
      vehicle_id: vehicleId,
      maintenance_date: maintenanceDate,
      field_name: "inspection",
      field_label: "정기점검",
      date_value: inspectionDate,
      text_value: `${inspectionName} (${inspectionResult})`,
    })

    if (historyError) {
      console.error("[v0] Error adding inspection to history:", historyError)
    }

    return { success: true }
  } catch (error) {
    console.error("[v0] Error in addInspectionRecord:", error)
    return { success: false, error: "정기검사 기록 추가 중 오류가 발생했습니다." }
  }
}
