import { Header } from "../../components/header";
import { Footer } from "../../components/footer";
import { checkAdmin } from "../actions";
import { redirect } from 'next/navigation';
import { NoticeForm } from "./notice-form";

export default async function WritePage() {
  const isAdmin = await checkAdmin();
  if (!isAdmin) redirect("/enerplate/login");

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm">
          <h1 className="text-2xl font-bold mb-6 text-slate-900">Write Notice</h1>
          <NoticeForm />
        </div>
      </main>

      <Footer />
    </div>
  );
}
