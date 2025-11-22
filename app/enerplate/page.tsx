"use client";

import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { useLang } from "./context/lang-context";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Factory, Leaf, ShieldCheck, Users } from 'lucide-react';

export default function EnerplateHome() {
  const { t } = useLang();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[600px] flex items-center justify-center overflow-hidden bg-slate-900">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0064b0]/90 to-slate-900/80 z-10" />
          {/* Abstract Tech Background */}
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
          
          <div className="container relative z-20 px-4 text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight whitespace-pre-line">
              {t("hero.title")}
            </h1>
            <p className="text-xl md:text-2xl text-slate-200 mb-8 max-w-3xl mx-auto">
              {t("hero.subtitle")}
            </p>
            <div className="flex justify-center gap-4">
              <a href="#business" className="bg-white text-[#0064b0] px-8 py-3 rounded-full font-bold hover:bg-slate-100 transition-colors">
                {t("nav.business")}
              </a>
              <a href="#contact" className="border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white/10 transition-colors">
                {t("nav.contact")}
              </a>
            </div>
          </div>
        </section>

        {/* Overview Section */}
        <section id="about" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="w-full md:w-1/2">
                <h2 className="text-3xl font-bold text-slate-900 mb-8 border-l-4 border-[#0064b0] pl-4">
                  {t("overview.title")}
                </h2>
                <div className="space-y-4 text-lg">
                  <div className="flex border-b py-3">
                    <span className="w-32 font-bold text-slate-500">{t("overview.est")}</span>
                    <span>2025. 10. 01</span>
                  </div>
                  <div className="flex border-b py-3">
                    <span className="w-32 font-bold text-slate-500">{t("overview.ceo")}</span>
                    <span>{t("ceo.name")}</span>
                  </div>
                  <div className="flex border-b py-3">
                    <span className="w-32 font-bold text-slate-500">{t("overview.loc")}</span>
                    <span>{t("contact.addr_val")}</span>
                  </div>
                  <div className="flex py-3">
                    <span className="w-32 font-bold text-slate-500">{t("overview.biz")}</span>
                    <span>{t("overview.biz_desc")}</span>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/2 bg-slate-100 p-8 rounded-2xl">
                <h3 className="text-2xl font-bold mb-6 text-[#0064b0]">{t("ceo.title")}</h3>
                <div className="space-y-4 text-slate-700 leading-relaxed">
                  <p>{t("ceo.p1")}</p>
                  <p>{t("ceo.p2")}</p>
                  <p>{t("ceo.p3")}</p>
                  <p className="font-medium text-slate-900">{t("ceo.p4")}</p>
                </div>
                <div className="mt-6 text-right">
                  <p className="font-signature text-xl">{t("ceo.name")}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Business Section */}
        <section id="business" className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">{t("biz.title")}</h2>
              <div className="w-20 h-1 bg-[#0064b0] mx-auto"></div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Factory, title: "biz.1.title", desc: "biz.1.desc" },
                { icon: Leaf, title: "biz.2.title", desc: "biz.2.desc" },
                { icon: Users, title: "biz.3.title", desc: "biz.3.desc" },
                { icon: ShieldCheck, title: "biz.4.title", desc: "biz.4.desc" },
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border-t-4 border-transparent hover:border-[#0064b0]">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-[#0064b0] mb-6">
                    <item.icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{t(item.title)}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {t(item.desc)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section id="vision" className="py-20 bg-[#0064b0] text-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">{t("vision.title")}</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {["vision.1", "vision.2", "vision.3", "vision.4"].map((key, idx) => (
                <div key={idx} className="flex flex-col items-center text-center p-6 bg-white/10 rounded-lg backdrop-blur-sm">
                  <div className="w-10 h-10 rounded-full bg-white text-[#0064b0] flex items-center justify-center font-bold mb-4">
                    {idx + 1}
                  </div>
                  <h3 className="text-lg font-bold">{t(key)}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto bg-slate-50 rounded-2xl overflow-hidden shadow-lg flex flex-col md:flex-row">
              <div className="w-full md:w-1/2 bg-slate-900 p-10 text-white flex flex-col justify-center">
                <h2 className="text-3xl font-bold mb-6">{t("contact.title")}</h2>
                <p className="mb-8 text-slate-400">
                  {t("nav.contact")}
                </p>
                <div className="space-y-6">
                  <div>
                    <p className="text-sm text-slate-400 mb-1">{t("contact.tel")}</p>
                    <p className="text-2xl font-bold">054-715-5112</p>
                    <p className="text-xs text-slate-500">09:00 ~ 18:00</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400 mb-1">{t("contact.fax")}</p>
                    <p className="text-xl">054-715-5118</p>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/2 p-10 flex flex-col justify-center">
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{t("contact.addr")}</h3>
                  <p className="text-slate-600">{t("contact.addr_val")}</p>
                </div>
                <div className="bg-blue-50 p-6 rounded-lg">
                  <p className="text-[#0064b0] font-medium">
                    {useLang().lang === 'ko' 
                      ? "제품문의, 기술상담, 협력제안 등 모든 문의사항을 환영합니다." 
                      : "We welcome all inquiries including product inquiries, technical consultation, and partnership proposals."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
