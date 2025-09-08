"use client";
import React, { useRef, useEffect, useState } from "react";


function PromoCard({ imageSrc, title, subtitle, price }) {
  return (
    <div className="w-[340px] min-w-[340px] md:w-[360px] md:min-w-[360px] lg:w-[420px] lg:min-w-[420px] flex-shrink-0 snap-start h-[480px]">
      <div className="bg-white rounded-2xl overflow-hidden shadow-md h-full flex flex-col">
        <div className="h-44 lg:h-48 w-full overflow-hidden flex-shrink-0">
          <img src={imageSrc} alt={title} className="w-full h-full object-cover" />
        </div>

        <div className="px-6 py-5 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-lg md:text-xl font-bold text-[#0b2b54] leading-snug">{title}</h3>

            <div className="mt-4 text-2xl font-extrabold text-[#e31b35]">{price}</div>

            <p className="mt-4 text-sm text-gray-500">{subtitle}</p>
          </div>

          <div className="mt-6">
            <div className="text-red-500">&rarr;</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PromoSliderRoaMAX() {
  const containerRef = useRef(null);
  const [cardWidth, setCardWidth] = useState(380);
  const [visibleCount, setVisibleCount] = useState(1);
  const [pageCount, setPageCount] = useState(1);
  const [activePage, setActivePage] = useState(0);

  const data = [
    { image: "/roamax1.png", title: "eSIM RoaMAX Singapore", subtitle: "Internet Roaming 5GB - 7 Hari", price: "Rp50.000", href: "/product/roamax-singapore" },
    { image: "/roamax2.png", title: "eSIM RoaMAX Malaysia", subtitle: "Internet Roaming 5GB - 7 Hari", price: "Rp50.000", href: "/product/roamax-malaysia" },
    { image: "/roamax3.png", title: "eSIM RoaMAX Australia & New Zealand", subtitle: "Internet Roaming 5GB - 7 Hari", price: "Rp50.000", href: "/product/roamax-aus" },
    { image: "/roamax4.png", title: "eSIM RoaMAX Thailand", subtitle: "Internet Roaming 5GB - 7 Hari", price: "Rp50.000", href: "/product/roamax-th" },
    { image: "/roamax5.png", title: "eSIM RoaMAX Japan", subtitle: "Internet Roaming 5GB - 7 Hari", price: "Rp50.000", href: "/product/roamax-jp" },
    { image: "/roamax6.png", title: "eSIM RoaMAX Korea", subtitle: "Internet Roaming 5GB - 7 Hari", price: "Rp50.000", href: "/product/roamax-kr" },
    { image: "/roamax7.png", title: "eSIM RoaMAX Europe", subtitle: "Internet Roaming 5GB - 7 Hari", price: "Rp50.000", href: "/product/roamax-eu" },
  ];

  useEffect(() => {
    function updateSizes() {
      const container = containerRef.current;
      if (!container) return;
      const sample = container.querySelector('[data-sample-card]');
      if (!sample) return;
      const cw = Math.round(sample.getBoundingClientRect().width);
      const contW = Math.round(container.getBoundingClientRect().width);
      const vis = Math.max(1, Math.floor(contW / cw));

      setCardWidth(cw);
      setVisibleCount(vis);
      setPageCount(Math.max(1, Math.ceil(data.length / vis)));
    }
    updateSizes();
    window.addEventListener('resize', updateSizes);
    return () => window.removeEventListener('resize', updateSizes);
  }, [data.length]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    function onScroll() {
      const left = el.scrollLeft;
      const perPage = cardWidth * visibleCount;
      const page = Math.round(left / (perPage || 1));
      setActivePage(page);
    }
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [cardWidth, visibleCount]);

  function scrollToPage(pageIndex) {
    const el = containerRef.current;
    if (!el) return;
    const left = pageIndex * cardWidth * visibleCount;
    el.scrollTo({ left, behavior: 'smooth' });
  }

  function next() {
    scrollToPage(Math.min(pageCount - 1, activePage + 1));
  }
  function prev() {
    scrollToPage(Math.max(0, activePage - 1));
  }

  return (
    <section className="py-12 bg-[#d9eef8]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-8">
          <div className="mx-auto w-24 h-1 bg-[#e31b35] rounded-full mb-4"></div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#0b2b54]">Paket RoaMAX eSIM</h2>
        </div>

        <div className="relative">
          <button
            onClick={prev}
            aria-label="Previous"
            className="hidden md:flex absolute -left-5 top-1/2 -translate-y-1/2 z-20 bg-white p-3 rounded-full shadow-md"
          >
            <svg className="w-4 h-4 text-gray-700" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <button
            onClick={next}
            aria-label="Next"
            className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 bg-white p-3 rounded-full shadow-md"
          >
            <svg className="w-4 h-4 text-[#e31b35]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 6l6 6-6 6" />
            </svg>
          </button>

          <style>{`@media  {.no-scrollbar::-webkit-scrollbar{display:none;} .no-scrollbar{-ms-overflow-style:none;scrollbar-width:none;}}`}</style>

          <div
            ref={containerRef}
            className="no-scrollbar overflow-x-auto scroll-smooth snap-x snap-mandatory flex gap-6 py-6 px-2 md:px-6"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {data.map((d, i) => (
              <a key={i} data-sample-card={i === 0 ? true : undefined} href={d.href} className="block">
                <PromoCard imageSrc={d.image} title={d.title} subtitle={d.subtitle} price={d.price} />
              </a>
            ))}
          </div>

          <div className="mt-6 flex justify-center items-center">
            <div className="flex items-center gap-3">
              {Array.from({ length: pageCount }).map((_, idx) => (
                <button
                  key={idx}
                  aria-label={`Go to page ${idx + 1}`}
                  onClick={() => scrollToPage(idx)}
                  className={`transition-all rounded-full ${activePage === idx ? 'bg-[#e31b35] w-8 h-3 rounded-full' : 'bg-[#d9e6ef] w-3 h-3'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
