import { Header } from "../components/header";
import { Footer } from "../components/footer";
import { getNotices, checkAdmin, deleteNotice, logoutAction } from "./actions";
import Link from "next/link";
import { Trash2, Lock, LogOut, Paperclip, Download } from 'lucide-react';

function NoticeContent({ content }: { content: string }) {
  const parts = content.split(/(!\[.*?\]$$.*?$$)/g);
  
  return (
    <div className="text-slate-600 whitespace-pre-wrap mb-4">
      {parts.map((part, index) => {
        const match = part.match(/!\[(.*?)\]$$(.*?)$$/);
        if (match) {
          return (
            <img 
              key={index} 
              src={match[2] || "/placeholder.svg"} 
              alt={match[1] || "image"} 
              className="max-w-full h-auto rounded-lg my-4" 
            />
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </div>
  );
}

const parseAttachments = (data: any) => {
  if (!data) return [];
  if (Array.isArray(data)) return data;
  
  if (typeof data === 'string') {
    try {
      const trimmed = data.trim();
      if (!trimmed) return [];
      const parsed = JSON.parse(trimmed);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.error("Failed to parse attachments:", e);
      return [];
    }
  }
  
  return [];
};

export default async function NoticePage() {
  const notices = await getNotices();
  const isAdmin = await checkAdmin();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Notice</h1>
          <div className="flex gap-4">
            {isAdmin ? (
              <>
                <Link 
                  href="/enerplate/notice/write" 
                  className="bg-[#0064b0] text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                >
                  Write
                </Link>
                <form action={logoutAction}>
                  <button className="flex items-center gap-2 text-slate-600 hover:text-red-500 px-4 py-2">
                    <LogOut size={18} /> Logout
                  </button>
                </form>
              </>
            ) : (
              <Link 
                href="/enerplate/login" 
                className="flex items-center gap-2 text-slate-600 hover:text-[#0064b0]"
              >
                <Lock size={18} /> Admin Login
              </Link>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {notices.length === 0 ? (
            <div className="p-12 text-center text-slate-500">
              No posts found.
            </div>
          ) : (
            <div className="divide-y">
              {notices.map((notice: any) => {
                const attachments = parseAttachments(notice.attachments);
                
                return (
                  <div key={notice.id} className="p-6 hover:bg-slate-50 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-slate-800">{notice.title}</h3>
                      {isAdmin && (
                        <form action={deleteNotice.bind(null, notice.id)}>
                          <button 
                            className="text-slate-400 hover:text-red-500 transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={18} />
                          </button>
                        </form>
                      )}
                    </div>
                    
                    <NoticeContent content={notice.content} />
                    
                    {attachments.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-slate-100">
                        <h4 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                          <Paperclip size={14} /> Attachments
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {attachments.map((file: any, i: number) => (
                            <a 
                              key={i}
                              href={file.url}
                              download
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2 rounded-lg transition-colors"
                            >
                              <Download size={12} />
                              {file.name}
                              <span className="text-slate-400">({Math.round(file.size / 1024)}KB)</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="text-xs text-slate-400 mt-4">
                      {new Date(notice.created_at).toLocaleDateString()}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
