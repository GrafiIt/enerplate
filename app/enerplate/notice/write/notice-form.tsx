"use client";

import { useState, useRef } from "react";
import { uploadImage, createNotice } from "../actions";
import { ImageIcon, Paperclip, X } from 'lucide-react';

export function NoticeForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [content, setContent] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [attachments, setAttachments] = useState<File[]>([]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const result = await uploadImage(formData);
      if (result.url) {
        const imageMarkdown = `\n![image](${result.url})\n`;
        setContent(prev => prev + imageMarkdown);
      }
    } catch (error) {
      console.error("Upload failed", error);
      alert("Image upload failed");
    }
  };

  const handleAttachmentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setAttachments(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const removeAttachment = (index: number) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <form action={createNotice} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
        <input 
          type="text" 
          name="title" 
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#0064b0] outline-none"
          required 
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Content</label>
        <div className="relative">
          <textarea 
            name="content" 
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={15}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#0064b0] outline-none resize-none font-mono text-sm"
            required 
          />
          <div className="absolute top-2 right-2 flex gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-2 bg-white rounded-full shadow hover:bg-slate-50 text-slate-600"
              title="Insert Image"
            >
              <ImageIcon size={20} />
            </button>
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="image/*"
              onChange={handleImageUpload}
            />
          </div>
        </div>
        <p className="text-xs text-slate-500 mt-1">Click the image icon to insert an image into the content.</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Attachments</label>
        <div className="border rounded-lg p-4 bg-slate-50">
          <input
            type="file"
            name="attachments"
            multiple
            className="block w-full text-sm text-slate-500
              file:mr-4 file:py-2 file:px-4
              file:rounded-full file:border-0
              file:text-sm file:font-semibold
              file:bg-blue-50 file:text-[#0064b0]
              hover:file:bg-blue-100"
          />
          {/* Note: We rely on the native input for file submission for simplicity in Server Actions */}
        </div>
      </div>
      
      <div className="flex gap-4">
        <button 
          type="submit" 
          disabled={isSubmitting}
          className="flex-1 bg-[#0064b0] text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>
        <a 
          href="/enerplate/notice"
          className="flex-1 bg-slate-100 text-slate-700 py-3 rounded-lg font-bold hover:bg-slate-200 transition-colors text-center"
        >
          Cancel
        </a>
      </div>
    </form>
  );
}
