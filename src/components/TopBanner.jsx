"use client";

import React, { useState, useRef, useEffect } from "react";

// TopBanner.jsx
// - Responsive header with promo banner, top quick links, language selector, main nav
// - Desktop: horizontal nav with dropdown menus that overlay (don't push content)
// - Dropdowns open on click (not hover). Clicking outside or clicking the same title again closes it.
// - Mobile: hamburger reveals a FULL-SCREEN overlay menu (position: fixed) that **overlays** page content
//   — this prevents pushing content below the header. The overlay contains top quick links, TSHOP/MYTELKOMSEL,
//   language selector, and main nav as accordions. Close with X or tapping outside (or hamburger again).

const NAV = {
  "IndiHome": ["Beranda IndiHome", "Paket Add-On", "FAQ"],
  "Produk": [
    "Telkomsel One",
    "SIMPATI",
    "Telkomsel Halo",
    "by.U",
    "Roaming & SLI",
    "Telkomsel Orbit",
    "EZnet",
    "EZnet Wireless",
    "Bundling",
    "5G",
  ],
  "Layanan Digital": [
    "Video",
    "Games",
    "Musik",
    "Lifestyle",
    "Kuncie",
    "Telkomsel Poin",
    "Telkomsel SmartPay",
    "LinkAja",
    "DigiPOS",
    "Aplikasi Kami",
    "Layanan Tambahan",
  ],
  "Jelajah": [
    "Jelajah Nusantara",
    "Jelajah Lifestyle",
    "Jelajah Promo",
    "Jelajah Video",
  ],
  "Bantuan": ["Pusat Bantuan", "GraPARI Online", "Kebijakan Privasi"],
};

export default function TopBanner() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState({});
  const navRef = useRef(null);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    function handler(e) {
      if (!navRef.current) return;
      if (!navRef.current.contains(e.target)) setOpenMenu(null);
    }
    function onKey(e) {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const toggleMobileSub = (key) => {
    setMobileExpanded((s) => ({ ...s, [key]: !s[key] }));
  };

  return (
    <header className="w-full bg-[#f6f1f2]">
      <a
        href="https://www.telkomsel.com/shops/promo/berbagikebahagiaan?utm_source=wec&utm_medium=thematicbanner&utm_campaign=homepagenontsel"
        target="_blank"
        rel="noopener noreferrer"
        className="w- block"
      >
        <picture className="">
          <source srcSet="/topbannerM.png" media="(max-width: 968px)" />
          <img
            src="/topbanner.png"
            alt="Promo Telkomsel"
            className="w-[100%] lg:w-[95%] mx-auto h-26 md:h-18 "
            loading="lazy"
          />
        </picture>
      </a> 

      <div className="w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 py-3">
          <div className="hidden sm:flex flex-wrap items-center gap-3">
            <a href="#" className="text-red-600 text-xs font-semibold hover:underline">PERSONAL</a>
            <a href="https://www.telkomsel.com/enterprise" target="_blank" rel="noreferrer" className="text-gray-600 text-xs font-medium hover:underline">ENTERPRISE</a>
            <a href="https://www.telkomsel.com/about-us" target="_blank" rel="noreferrer" className="text-gray-600 text-xs font-medium hover:underline">TENTANG KAMI</a>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-4">
              <a href="#" className="text-gray-600 text-xs font-medium hover:underline">TSHOP</a>
              <a href="#" className="text-gray-600 text-xs font-medium hover:underline">MYTELKOMSEL</a>
            </div>

            <div className="hidden sm:flex items-center gap-3">
              <div className="flex items-center gap-2 text-xs">
                <img src="/logo_id.svg" alt="ID" className="w-4 h-4" />
                <a href="#" className="text-black font-bold">ID</a>
              </div>
              <span className="text-gray-300">|</span>
              <div className="flex items-center gap-2 text-xs">
                <img src="/logo_en.svg" alt="EN" className="w-4 h-4" />
                <a href="#" className="text-black">EN</a>
              </div>
            </div>
          </div>
        </div>
      </div>


      <nav className="w-full bg-white shadow-sm" ref={navRef}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-6">
              <a href="#" className="flex items-center">
                <img src="/Logo.svg" alt="Telkomsel" className="h-8 w-auto" />
              </a>


              <div className="hidden lg:flex items-center gap-6">
                {Object.keys(NAV).map((key) => (
                  <div key={key} className="relative">
                    <button
                      onClick={() => setOpenMenu((s) => (s === key ? null : key))}
                      aria-expanded={openMenu === key}
                      className="flex items-center gap-2 text-sm font-semibold text-slate-800 hover:text-slate-900 focus:outline-none"
                    >
                      <span>{key}</span>
                      <svg width="12" height="12" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 7l5 5 5-5" stroke="#0f172a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>

                    <div
                      className={`transition-opacity duration-150 z-50 absolute top-full left-0 mt-3 ${openMenu === key ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
                      style={{ minWidth: 220 }}
                    >
                      <div className="bg-white rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 overflow-hidden">
                        <div className="p-4">
                          {NAV[key].map((item) => (
                            <a key={item} href="#" className="block text-sm text-slate-700 py-2 hover:text-slate-900">
                              {item}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button aria-label="Search" className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-gray-50 hover:bg-gray-100">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 21l-4.35-4.35" stroke="#0f172a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="11" cy="11" r="6" stroke="#0f172a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <a href="#" className="hidden md:inline-flex items-center bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-full text-sm font-semibold">Beli Perdana</a>

              <button
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-gray-50 hover:bg-gray-100"
                onClick={() => setMobileOpen((s) => !s)}
                aria-expanded={mobileOpen}
                aria-label="Toggle menu"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 6h18M3 12h18M3 18h18" stroke="#0f172a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>

          {mobileOpen && (
            <div className="fixed inset-0 z-50">

              <div className="absolute inset-0 bg-black/30" onClick={() => setMobileOpen(false)} />


              <div className="absolute inset-x-0 top-20 bottom-0 bg-white overflow-auto">
                <div className="max-w-lg mx-auto p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <div className="flex gap-3">
                        <a href="#" className="text-red-600 text-sm font-semibold">PERSONAL</a>
                        <a href="https://www.telkomsel.com/enterprise" target="_blank" rel="noreferrer" className="text-slate-700 text-sm">ENTERPRISE</a>
                        <a href="https://www.telkomsel.com/about-us" target="_blank" rel="noreferrer" className="text-slate-700 text-sm">TENTANG KAMI</a>
                      </div>

                      <div className="flex gap-4 mt-3">
                        <a href="#" className="text-slate-700 text-sm">TSHOP</a>
                        <a href="#" className="text-slate-700 text-sm">MYTELKOMSEL</a>
                      </div>

                      <div className="flex gap-3 mt-3 items-center">
                        <div className="flex items-center gap-2">
                          <img src="/logo_id.svg" alt="ID" className="w-4 h-4" />
                          <a href="#" className="text-sm font-bold">ID</a>
                        </div>
                        <span className="text-gray-300">|</span>
                        <div className="flex items-center gap-2">
                          <img src="/logo_en.svg" alt="EN" className="w-4 h-4" />
                          <a href="#" className="text-sm">EN</a>
                        </div>
                      </div>
                    </div>

                    <button className="p-2 rounded-md bg-gray-100" onClick={() => setMobileOpen(false)} aria-label="Close menu">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6 6l12 12M6 18L18 6" stroke="#0f172a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  </div>

                  <div className="pt-4 border-t border-gray-100" />

                  <div className="mt-4 space-y-2">
                    {Object.keys(NAV).map((key) => (
                      <div key={key} className="bg-white rounded-lg shadow-sm overflow-hidden">
                        <button
                          onClick={() => toggleMobileSub(key)}
                          className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-slate-800"
                        >
                          <span>{key}</span>
                          <svg className={`transform transition-transform ${mobileExpanded[key] ? "rotate-180" : "rotate-0"}`} width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 9l6 6 6-6" stroke="#0f172a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </button>

                        {mobileExpanded[key] && (
                          <div className="px-4 pb-3">
                            {NAV[key].map((item) => (
                              <a key={item} href="#" className="block text-sm text-slate-700 py-2 pl-2 hover:text-slate-900">{item}</a>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="pt-6 flex items-center justify-between">
                    <a href="#" className="inline-flex items-center bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full text-sm font-semibold">Beli Perdana</a>
                    <button className="inline-flex items-center bg-gray-50 px-3 py-2 rounded-lg">Login</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
