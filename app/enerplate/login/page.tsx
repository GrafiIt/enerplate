"use client";

import { Header } from "../components/header";
import { Footer } from "../components/footer";
import { loginAction } from "../notice/actions";
import { useState } from "react";

export default function LoginPage() {
  const [error, setError] = useState("");

  async function handleSubmit(formData: FormData) {
    const res = await loginAction(formData);
    if (res?.error) {
      setError(res.error);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
          <h1 className="text-2xl font-bold text-center mb-6 text-slate-900">Admin Login</h1>
          
          <form action={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">ID</label>
              <input 
                type="text" 
                name="id" 
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#0064b0] outline-none"
                required 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input 
                type="password" 
                name="pw" 
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#0064b0] outline-none"
                required 
              />
            </div>
            
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            
            <button 
              type="submit" 
              className="w-full bg-[#0064b0] text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors"
            >
              Login
            </button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
