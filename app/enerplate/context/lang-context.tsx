"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type Lang = "ko" | "en";

interface LangContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
}

const LangContext = createContext<LangContextType | undefined>(undefined);

// Translation Dictionary
const translations: Record<string, Record<Lang, string>> = {
  // Nav
  "nav.home": { ko: "홈", en: "Home" },
  "nav.about": { ko: "회사소개", en: "About Us" },
  "nav.business": { ko: "사업영역", en: "Business" },
  "nav.vision": { ko: "비전", en: "Vision" },
  "nav.notice": { ko: "공지사항", en: "Notice" },
  "nav.contact": { ko: "연락처", en: "Contact" },
  
  // Hero
  "hero.title": { ko: "수소연료전지의 미래를 여는\n탄소복합분리판 전문기업", en: "Opening the Future of Hydrogen Fuel Cells\nCarbon Composite Bipolar Plate Specialist" },
  "hero.subtitle": { ko: "(주)에너플레이트는 혁신과 신뢰를 바탕으로 수소경제시대를 선도합니다.", en: "Enerplate leads the hydrogen economy era based on innovation and trust." },
  
  // Overview
  "overview.title": { ko: "회사개요", en: "Company Overview" },
  "overview.ceo": { ko: "대표이사", en: "CEO" },
  "overview.est": { ko: "설립일", en: "Established" },
  "overview.loc": { ko: "본사소재지", en: "Location" },
  "overview.biz": { ko: "주요사업", en: "Main Business" },
  "overview.biz_desc": { ko: "두산퓨얼셀 수소연료전지용 탄소복합분리판 제조 및 공급", en: "Manufacturing and supply of carbon composite bipolar plates for Doosan Fuel Cell" },
  
  // CEO
  "ceo.title": { ko: "대표이사 인사말", en: "CEO Message" },
  "ceo.name": { ko: "이동윤", en: "Lee Dong-yoon" },
  "ceo.p1": { ko: "안녕하십니까. (주)에너플레이트 대표이사 이동윤입니다.", en: "Hello, I am Lee Dong-yoon, CEO of Enerplate Co., Ltd." },
  "ceo.p2": { ko: "우리는 친환경 수소연료전지 산업의 핵심 소재인 탄소복합분리판을 전문적으로 제조하는 기업으로, 미래 에너지 산업의 성장과 탄소중립 실현에 기여하고자 합니다.", en: "We specialize in manufacturing carbon composite bipolar plates, a core material for the eco-friendly hydrogen fuel cell industry, contributing to future energy growth and carbon neutrality." },
  "ceo.p3": { ko: "수소경제는 단순한 트렌드가 아닌 인류의 지속가능한 미래를 위한 필수 과제입니다. 전 세계가 탄소중립을 향해 나아가는 지금, 수소연료전지 시장은 폭발적으로 성장할 것이며, 우리는 그 중심에서 핵심 역할을 담당하겠습니다.", en: "The hydrogen economy is essential for a sustainable future. As the world moves toward carbon neutrality, we will play a key role in the exploding hydrogen fuel cell market." },
  "ceo.p4": { ko: "기술혁신과 성실한 노력, 그리고 흔들림 없는 품질경영을 통해 고객과 사회로부터 신뢰받는 기업으로 성장하겠습니다.", en: "We will grow into a trusted company through technological innovation, diligent effort, and unwavering quality management." },

  // Business
  "biz.title": { ko: "사업영역", en: "Business Areas" },
  "biz.1.title": { ko: "핵심제품생산", en: "Core Production" },
  "biz.1.desc": { ko: "수소연료전지용 고품질 탄소복합분리판을 설계부터 제조, 검수까지 일관 생산합니다.", en: "Integrated production of high-quality carbon composite bipolar plates from design to manufacturing and inspection." },
  "biz.2.title": { ko: "친환경소재개발", en: "Eco-Material R&D" },
  "biz.2.desc": { ko: "차세대 친환경 에너지 소재 개발에 집중하며 탄소중립 실현에 기여합니다.", en: "Focusing on next-generation eco-friendly energy materials to contribute to carbon neutrality." },
  "biz.3.title": { ko: "전략적 파트너십", en: "Strategic Partnership" },
  "biz.3.desc": { ko: "두산퓨얼셀 등 주요 기업들과 긴밀히 협력하여 안정적인 공급망을 구축합니다.", en: "Building stable supply chains through close cooperation with major companies like Doosan Fuel Cell." },
  "biz.4.title": { ko: "품질혁신", en: "Quality Innovation" },
  "biz.4.desc": { ko: "철저한 품질관리 시스템으로 업계 최고 수준의 경쟁력을 확보합니다.", en: "Securing top-tier competitiveness through a thorough quality management system." },

  // Vision
  "vision.title": { ko: "비전과 미래전략", en: "Vision & Strategy" },
  "vision.1": { ko: "생산능력확대", en: "Capacity Expansion" },
  "vision.2": { ko: "기술선도", en: "Tech Leadership" },
  "vision.3": { ko: "글로벌협력", en: "Global Cooperation" },
  "vision.4": { ko: "지속가능경영", en: "Sustainability" },

  // Contact
  "contact.title": { ko: "연락처 안내", en: "Contact Us" },
  "contact.tel": { ko: "대표전화", en: "Tel" },
  "contact.fax": { ko: "팩스", en: "Fax" },
  "contact.addr": { ko: "주소", en: "Address" },
  "contact.addr_val": { ko: "경북 구미시 3공단3로 220 (진평동)", en: "220, 3-gongdan 3-ro, Gumi-si, Gyeongsangbuk-do, Republic of Korea" },
  
  // Notice
  "notice.title": { ko: "공지사항", en: "Notice" },
  "notice.write": { ko: "글쓰기", en: "Write" },
  "notice.login": { ko: "관리자 로그인", en: "Admin Login" },
  "notice.logout": { ko: "로그아웃", en: "Logout" },
  "notice.no_posts": { ko: "등록된 게시글이 없습니다.", en: "No posts found." },
  "notice.delete": { ko: "삭제", en: "Delete" },
  "notice.confirm_delete": { ko: "정말 삭제하시겠습니까?", en: "Are you sure you want to delete?" },
};

export const EnerplateLangProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>("ko");

  const t = (key: string) => {
    return translations[key]?.[lang] || key;
  };

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
};

export const useLang = () => {
  const context = useContext(LangContext);
  if (!context) throw new Error("useLang must be used within EnerplateLangProvider");
  return context;
};
