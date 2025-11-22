"use server";

import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { redirect } from 'next/navigation';
import { put } from "@vercel/blob";

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function loginAction(formData: FormData) {
  const id = formData.get("id") as string;
  const pw = formData.get("pw") as string;

  if (id === "admin" && pw === "ener1004@") {
    cookies().set("enerplate_admin", "true", { httpOnly: true, path: "/" });
    redirect("/enerplate/notice");
  } else {
    return { error: "Invalid credentials" };
  }
}

export async function logoutAction() {
  cookies().delete("enerplate_admin");
  redirect("/enerplate/notice");
}

export async function createNotice(formData: FormData) {
  const isAdmin = cookies().get("enerplate_admin")?.value === "true";
  if (!isAdmin) return { error: "Unauthorized" };

  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  
  const attachmentFiles = formData.getAll("attachments") as File[];
  const attachments = [];

  for (const file of attachmentFiles) {
    if (file.size > 0) {
      const blob = await put(file.name, file, {
        access: "public",
        addRandomSuffix: true,
      });
      attachments.push({
        name: file.name,
        url: blob.url,
        size: file.size,
        type: file.type
      });
    }
  }

  const { error } = await supabase
    .from("enerplate_notices")
    .insert([{ 
      title, 
      content,
      attachments: JSON.stringify(attachments)
    }]);

  if (error) return { error: error.message };
  redirect("/enerplate/notice");
}

export async function deleteNotice(id: number) {
  const isAdmin = cookies().get("enerplate_admin")?.value === "true";
  if (!isAdmin) return { error: "Unauthorized" };

  const { error } = await supabase
    .from("enerplate_notices")
    .delete()
    .eq("id", id);

  if (error) return { error: error.message };
  redirect("/enerplate/notice");
}

export async function getNotices() {
  const { data, error } = await supabase
    .from("enerplate_notices")
    .select("*")
    .order("created_at", { ascending: false });
  
  return data || [];
}

export async function checkAdmin() {
  return cookies().get("enerplate_admin")?.value === "true";
}

export async function uploadImage(formData: FormData) {
  const isAdmin = cookies().get("enerplate_admin")?.value === "true";
  if (!isAdmin) return { error: "Unauthorized" };

  const file = formData.get("file") as File;
  if (!file) return { error: "No file provided" };

  const blob = await put(file.name, file, {
    access: "public",
    addRandomSuffix: true,
  });

  return { url: blob.url };
}
