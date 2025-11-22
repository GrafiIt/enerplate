"use client";

import Image from "next/image";
import { useLang } from "../context/lang-context";

export function Footer() {
  const { lang, t } = useLang();

  // Logo selection based on language (using vertical version for footer)
  const logoSrc = lang === "ko" 
    ? "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/B_CI-8aAVcdpxoqKvcR4ZjaaY0Lbj3B5IAV.png"
    : "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/D_CI-41ly6aqC8J6ePnVLzifHRrQvK38fN9.png";

  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-8 items-start justify-between">
          <div className="flex flex-col gap-4">
            <div className="relative h-16 w-48 bg-white/10 rounded p-2">
               <Image 
                src={logoSrc || "/placeholder.svg"} 
                alt="Enerplate Logo" 
                fill 
                className="object-contain object-left"
              />
            </div>
            <p className="text-sm max-w-md">
              {lang === 'ko' 
                ? "수소연료전지의 미래를 여는 탄소복합분리판 전문기업" 
                : "Carbon Composite Bipolar Plate Specialist Opening the Future of Hydrogen Fuel Cells"}
            </p>
          </div>
          
          <div className="text-sm space-y-2">
            <p><span className="font-bold text-white">{t("overview.ceo")}:</span> {t("ceo.name")}</p>
            <p><span className="font-bold text-white">{t("contact.tel")}:</span> 054-715-5112 | <span className="font-bold text-white">{t("contact.fax")}:</span> 054-715-5118</p>
            <p><span className="font-bold text-white">{t("contact.addr")}:</span> {t("contact.addr_val")}</p>
            <p className="mt-4 text-slate-500">© 2025 ENER PLATE Co., Ltd. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
