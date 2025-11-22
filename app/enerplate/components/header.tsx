"use client"

import Link from "next/link"
import Image from "next/image"
import { useLang } from "../context/lang-context"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Header() {
  const { lang, setLang, t } = useLang()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const logoSrc = lang === "ko" ? "/images/a-ci.png" : "/images/c-ci.png"

  return (
    <>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 9999,
          width: "100%",
          backgroundColor: "#ffffff",
          borderBottom: "1px solid #e5e7eb",
          boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1rem" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: "80px",
              gap: "2rem",
            }}
          >
            {/* Logo */}
            <Link href="/enerplate" style={{ flexShrink: 0 }}>
              <div style={{ position: "relative", height: "48px", width: "192px" }}>
                <Image
                  src={logoSrc || "/placeholder.svg"}
                  alt="Enerplate Logo"
                  fill
                  style={{ objectFit: "contain", objectPosition: "left" }}
                  priority
                />
              </div>
            </Link>

            <nav
              style={{
                display: "none",
                alignItems: "center",
                gap: "1.5rem",
                fontSize: "15px",
                fontWeight: 500,
                color: "#374151",
              }}
              className="desktop-nav"
            >
              <Link
                href="/enerplate#about"
                style={{
                  color: "#374151",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  padding: "0.5rem 0.75rem",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#2563eb")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#374151")}
              >
                {t("nav.about")}
              </Link>
              <Link
                href="/enerplate#business"
                style={{
                  color: "#374151",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  padding: "0.5rem 0.75rem",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#2563eb")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#374151")}
              >
                {t("nav.business")}
              </Link>
              <Link
                href="/enerplate#vision"
                style={{
                  color: "#374151",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  padding: "0.5rem 0.75rem",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#2563eb")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#374151")}
              >
                {t("nav.vision")}
              </Link>
              <Link
                href="/enerplate/notice"
                style={{
                  color: "#374151",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  padding: "0.5rem 0.75rem",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#2563eb")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#374151")}
              >
                {t("nav.notice")}
              </Link>
              <Link
                href="/enerplate#contact"
                style={{
                  color: "#374151",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  padding: "0.5rem 0.75rem",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#2563eb")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#374151")}
              >
                {t("nav.contact")}
              </Link>
            </nav>

            {/* 우측: 언어 선택 + 모바일 메뉴 버튼 */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              {/* 언어 토글 */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.25rem",
                  border: "1px solid #e5e7eb",
                  borderRadius: "0.5rem",
                  padding: "0.25rem",
                  backgroundColor: "#f9fafb",
                }}
              >
                <button
                  onClick={() => setLang("ko")}
                  style={{
                    padding: "0.5rem",
                    borderRadius: "0.25rem",
                    backgroundColor: lang === "ko" ? "#2563eb" : "transparent",
                    color: lang === "ko" ? "#ffffff" : "#4b5563",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "18px",
                  }}
                  title="한국어"
                >
                  🇰🇷
                </button>
                <button
                  onClick={() => setLang("en")}
                  style={{
                    padding: "0.5rem",
                    borderRadius: "0.25rem",
                    backgroundColor: lang === "en" ? "#2563eb" : "transparent",
                    color: lang === "en" ? "#ffffff" : "#4b5563",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "18px",
                  }}
                  title="English"
                >
                  🇺🇸
                </button>
              </div>

              <button
                className="mobile-menu-btn"
                style={{
                  display: "none",
                  padding: "0.5rem",
                  border: "none",
                  backgroundColor: "transparent",
                  cursor: "pointer",
                  borderRadius: "0.5rem",
                }}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="메뉴 열기"
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f3f4f6")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div
            className="mobile-menu"
            style={{
              display: "none",
              borderTop: "1px solid #e5e7eb",
              backgroundColor: "#ffffff",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
            }}
          >
            <nav
              style={{
                display: "flex",
                flexDirection: "column",
                padding: "0.5rem 1rem",
              }}
            >
              <Link
                href="/enerplate#about"
                onClick={() => setIsMenuOpen(false)}
                style={{
                  padding: "0.75rem 0",
                  borderBottom: "1px solid #e5e7eb",
                  color: "#374151",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#2563eb")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#374151")}
              >
                {t("nav.about")}
              </Link>
              <Link
                href="/enerplate#business"
                onClick={() => setIsMenuOpen(false)}
                style={{
                  padding: "0.75rem 0",
                  borderBottom: "1px solid #e5e7eb",
                  color: "#374151",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#2563eb")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#374151")}
              >
                {t("nav.business")}
              </Link>
              <Link
                href="/enerplate#vision"
                onClick={() => setIsMenuOpen(false)}
                style={{
                  padding: "0.75rem 0",
                  borderBottom: "1px solid #e5e7eb",
                  color: "#374151",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#2563eb")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#374151")}
              >
                {t("nav.vision")}
              </Link>
              <Link
                href="/enerplate/notice"
                onClick={() => setIsMenuOpen(false)}
                style={{
                  padding: "0.75rem 0",
                  borderBottom: "1px solid #e5e7eb",
                  color: "#374151",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#2563eb")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#374151")}
              >
                {t("nav.notice")}
              </Link>
              <Link
                href="/enerplate#contact"
                onClick={() => setIsMenuOpen(false)}
                style={{
                  padding: "0.75rem 0",
                  color: "#374151",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#2563eb")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#374151")}
              >
                {t("nav.contact")}
              </Link>
            </nav>
          </div>
        )}
      </header>

      <style jsx>{`
        @media (min-width: 800px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-menu-btn {
            display: none !important;
          }
          .mobile-menu {
            display: none !important;
          }
        }
        
        @media (max-width: 799px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
          .mobile-menu {
            display: block !important;
          }
        }
      `}</style>
    </>
  )
}
