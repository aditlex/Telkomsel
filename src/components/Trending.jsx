"use client";
import React, { useRef } from "react";

export default function EntertainmentSection() {
  const scrollRef = useRef(null);

  const handleScroll = (direction = "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = Math.round(el.clientWidth * 0.7);
    el.scrollBy({ left: direction === "next" ? amount : -amount, behavior: "smooth" });
  };

  const cards = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    title:
      i % 2 === 0
        ? "SIMPATI - Terbaik Untukmu..."
        : "Bisa beli tiket LaLaLa Festival ..."
  }));

  return (
    <section className="bg-gradient-to-r from-[#14477c] to-[#07243a] text-white py-6 mb-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center md:items-start gap-8">      
        <div className="md:w-1/3 w-full">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Cerita trending di Telkomsel</h2>
          <p className="text-lg text-white/80 mb-6 leading-relaxed">
            Cek konten penawaran dan informasi menarik dari Telkomsel di sini!
          </p>

          <button
            className="inline-block rounded-full border-2 border-white/60 px-6 py-3 font-semibold hover:bg-white/5 transition"
            aria-label="Selengkapnya"
          >
            Selengkapnya
          </button>
        </div>

        <div className="md:w-2/3 w-full relative">
          <button
            onClick={() => handleScroll("prev")}
            aria-label="Scroll left"
            className="absolute -left-5 md:-left-10  top-1/2 -translate-y-1/2 z-20 bg-white rounded-full w-10 h-10 grid place-items-center shadow-md"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[#0b1720]">
              <path d="M15 18L9 12L15 6" stroke="#0b1720" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scroll-smooth px-6 py-4 snap-x snap-mandatory"
            style={{ msOverflowStyle: "none", scrollbarWidth: "none" }}
          >
            {cards.map((c) => (
              <article
                key={c.id}
                className="snap-start min-w-[190px] sm:min-w-[190px] md:min-w-[190px] lg:min-w-[220px] rounded-2xl overflow-hidden shadow-2xl relative bg-black/40"
                aria-label={`Trending ${c.id}`}
              >
                <img
                  src={`trending${c.id}.jpg`}
                  alt={`Trending ${c.id}`}
                  className="w-full h-[360px] object-cover block"
                />

                <div className="absolute top-4 right-4 bg-white/90 rounded-full p-2 shadow">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M8 5v14l11-7L8 5z" fill="#e11d2b" />
                  </svg>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <h3 className="text-lg font-bold truncate">{c.title}</h3>
                  <p className="text-sm text-white/80 mt-1 truncate">Simak informasinya di sini</p>
                </div>
              </article>
            ))}
          </div>

          <button
            onClick={() => handleScroll("next")}
            aria-label="Scroll right"
            className="absolute right-0 md:-right-10 top-1/2 -translate-y-1/2 z-20 bg-white rounded-full w-10 h-10 grid place-items-center shadow-md"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[#0b1720]">
              <path d="M9 6L15 12L9 18" stroke="#0b1720" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      <style jsx>{`
        .scroll-smooth::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
