"use client";

import React, { useRef, useState, useEffect } from "react";

export default function SimpatiHaloCarousel() {
  const [activeTab, setActiveTab] = useState("simpati");
  const [esim, setEsim] = useState(false);
  const simpatiRef = useRef(null);
  const haloRef = useRef(null);


  const generateCards = (prefix, style) => {
    return Array.from({ length: 13 }).map((_, i) => {
      if (style === "halo") {
        const quotaGB = Math.max(1, (i + 1) * 5); 
        const internetGB = Math.max(1, Math.ceil(quotaGB * 0.6));
        const callMin = (i + 1) * 10;
        const smsCount = (i + 1) * 15; 
        return {
          id: `${prefix}-${i + 1}`,
          title: `${prefix} Paket ${i + 1}`,
          price: `Rp ${((i + 1) * 30).toLocaleString()}.000`,
          quota: `${quotaGB} GB`,
          internet: `${internetGB} GB`,
          call: `${callMin} Menit`,
          sms: `${smsCount} SMS`,
          benefit: i % 3 === 0 ? "1 App" : "Benefit",
        };
      }

   
      return {
        id: `${prefix}-${i + 1}`,
        title: `${prefix} Paket ${i + 1}`,
        subtitle: `${Math.max(1, (i + 1) * 3)} GB`,

        price: i === 0 ? `Rp 30.000` : `Rp ${((i + 1) * 25).toLocaleString()}.000`,
        detail: "Internet",
        esimAvailable: i === 0,
      };
    });
  };

  const simpatiCards = generateCards("SIMPATI", "simpati");
  const haloCards = generateCards("HALO", "halo");


  const visibleCards = esim ? [simpatiCards[0]] : activeTab === "simpati" ? simpatiCards : haloCards;

  useEffect(() => {

    if (esim) {
      setActiveTab("simpati");
      const el = simpatiRef.current;
      if (el) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      }
    }
  }, [esim]);

  const scrollBy = (containerRef, direction = 1) => {
    const el = containerRef.current;
    if (!el) return;
    const width = el.clientWidth;
    el.scrollBy({ left: direction * width * 0.8, behavior: "smooth" });
  };

  const Icon = ({ name }) => {
    switch (name) {
      case "globe":
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2a10 10 0 100 20 10 10 0 000-20z" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2 12h20M12 2c2.5 3 2.5 12 0 20" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.7"/>
          </svg>
        );
      case "phone":
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22 16.92V21a1 1 0 01-1.11 1 19 19 0 01-8.63-3.17A19 19 0 014.17 7.11 1 1 0 015 6h4.09a1 1 0 01.95.68l.6 1.8a1 1 0 01-.25 1L8.7 11.7a12 12 0 005.6 5.6l1.22-1.98a1 1 0 011-.25l1.8.6a1 1 0 01.68.95V22z" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      case "sms":
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      default:
        return null;
    }
  };

  const Card = ({ c, variant = "simpati" }) => {
    const headerGradient =
      variant === "simpati"
        ? "linear-gradient(135deg,#ff2b4d 0%,#ff6b88 100%)"
        : "linear-gradient(135deg, #000080 0%,#0000ff 100%)";

    return (
      <article
        className={`flex-shrink-0 scroll-mx-4 snap-center bg-white rounded-2xl shadow-md overflow-hidden border border-transparent w-64 md:w-72 lg:w-80 mr-6`}
        aria-labelledby={c.id}
      >
        <div style={{ background: headerGradient }} className="p-6 text-white">
          <div className="text-sm font-semibold opacity-90">{c.title}</div>
          {variant === "simpati" ? (
            <div className="mt-3 text-2xl md:text-3xl font-extrabold tracking-tight">{c.subtitle}</div>
          ) : (
            <div className="mt-3 text-2xl md:text-3xl font-extrabold tracking-tight">{c.quota}</div>
          )}
        </div>

        <div className="p-5 bg-white min-h-[140px]">
          {variant === "simpati" ? (
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <Icon name="globe" />
              <div className="flex-1">{c.detail}</div>
              <div className="text-sm font-semibold text-slate-800">{c.subtitle}</div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm text-slate-700">
                <div className="flex items-center gap-3">
                  <Icon name="globe" />
                  <div>Kuota</div>
                </div>
                <div className="font-semibold text-slate-900">{c.quota}</div>
              </div>

              <div className="flex items-center justify-between text-sm text-slate-700">
                <div className="flex items-center gap-3">
                  <Icon name="globe" />
                  <div>Internet</div>
                </div>
                <div className="font-semibold text-slate-900">{c.internet}</div>
              </div>

              <div className="flex items-center justify-between text-sm text-slate-700">
                <div className="flex items-center gap-3">
                  <Icon name="phone" />
                  <div>Nelpon</div>
                </div>
                <div className="font-semibold text-slate-900">{c.call}</div>
              </div>

              <div className="flex items-center justify-between text-sm text-slate-700">
                <div className="flex items-center gap-3">
                  <Icon name="sms" />
                  <div>SMS ke Sesama</div>
                </div>
                <div className="font-semibold text-slate-900">{c.sms}</div>
              </div>

              <div className="text-sm text-slate-500">{c.benefit}</div>
            </div>
          )}

          <div className="mt-4 text-sm text-slate-500">
            {c.esimAvailable ? (esim ? "eSIM aktif" : "eSIM tersedia") : esim ? "Kartu ini tidak tersedia untuk eSIM" : "Kartu fisik"}
          </div>
        </div>

        <div className="p-6 bg-white border-t flex items-center justify-between">
          <div className={`text-lg font-extrabold ${variant === "simpati" ? "text-red-600" : "text-blue-700"} md:text-xl`}>{c.price}</div>
          <button className={`${variant === "simpati" ? "bg-red-50 text-red-600" : "bg-blue-50 text-blue-700"} px-4 py-2 rounded-full text-sm font-semibold`}>
            Pilih
          </button>
        </div>
      </article>
    );
  };

  return (
    <section className="w-full bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between">
          <div className="w-full">
            <div className="flex items-center gap-8 border-b border-slate-200 pb-6">
              <button
                onClick={() => setActiveTab("simpati")}
                className={`text-sm md:text-base font-extrabold uppercase tracking-wide pb-3 ${
                  activeTab === "simpati" ? "text-slate-900 border-b-4 border-blue-700" : "text-slate-300"
                }`}
                disabled={esim}
              >
                SIMPATI
              </button>

              <button
                onClick={() => setActiveTab("halo")}
                className={`text-sm md:text-base font-extrabold uppercase tracking-wide pb-3 ${
                  activeTab === "halo" ? "text-slate-900 border-b-4 border-blue-700" : "text-slate-300"
                }`}
                disabled={esim}
              >
                HALO
              </button>
            </div>
          </div>

          <div className="ml-6"></div>
        </div>

        <div className="mt-8 flex items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="text-sm font-semibold">eSIM</div>
            <button
              onClick={() => setEsim((s) => !s)}
              aria-pressed={esim}
              className={`relative inline-flex items-center h-8 w-14 rounded-full transition-colors focus:outline-none ${
                esim ? "bg-blue-500" : "bg-slate-100"
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-sm transition-transform ${
                  esim ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
        
          </div>
        </div>

        <div className="mt-10 relative">
          {!esim && (
            <button
              onClick={() => scrollBy(activeTab === "simpati" ? simpatiRef : haloRef, -1)}
              className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 z-20 bg-white rounded-full w-10 h-10 shadow flex items-center justify-center"
              aria-label="Scroll left"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18l-6-6 6-6" stroke="#0f172a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          )}

          {!esim && (
            <button
              onClick={() => scrollBy(activeTab === "simpati" ? simpatiRef : haloRef, 1)}
              className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 z-20 bg-white rounded-full w-10 h-10 shadow flex items-center justify-center"
              aria-label="Scroll right"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 6l6 6-6 6" stroke="#ff2b4d" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          )}

          <div className="mt-4">
            <div
              ref={activeTab === "halo" && !esim ? haloRef : simpatiRef}
              className="relative overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory flex items-start gap-6 py-6"
              style={{ WebkitOverflowScrolling: "touch" }}
            >
              {visibleCards.map((c) => (
                <Card c={c} key={c.id} variant={c.quota ? "halo" : "simpati"} />
              ))}
            </div>
          </div>
        </div>

      </div>

      <style jsx>{`\n        .no-scrollbar::-webkit-scrollbar { display: none; }\n        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }\n      `}</style>
    </section>
  );
}
