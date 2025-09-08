"use client";
import { useEffect, useRef, useState } from "react";

export default function HeroSlider({
  heightDesktop = "45vh",
  heightMobile = "70vh", 
  autoPlayInterval = 5000,
}) {
  const slides = [
    {
      id: 0,
      img: "/slidder1.jpg",
      title: "SIMPATI #TerbaikUntukmu",
      desc: "Pilihan terbaik untuk internet, telepon & SMS-an ke mana aja, serta #PilihBenefit gaya hidupmu cuma Rp35rb!",
      cta: "Beli sekarang",
    },
    {
      id: 1,
      img: "/slidder2.jpg",
      title: "Paket Hemat 2GB",
      desc: "Internet cepat untuk streaming & sosmed tanpa batas.",
      cta: "Lihat Paket",
    },
    {
      id: 2,
      img: "/slidder3.jpg",
      title: "Promo Roaming",
      desc: "Tetap terhubung saat di luar negeri dengan paket hemat.",
      cta: "Cek Sekarang",
    },
    {
      id: 3,
      img: "/slidder4.jpg",
      title: "Telkomsel Orbit",
      desc: "Internet rumah praktis tanpa kabel, cukup colok dan online.",
      cta: "Lihat Detail",
    },
    {
      id: 4,
      img: "/slidder5.jpg",
      title: "Bundling Smartphone",
      desc: "Dapatkan smartphone terbaru + paket data spesial.",
      cta: "Beli Sekarang",
    },
    {
      id: 5,
      img: "/slidder6.jpg",
      title: "Video & Hiburan",
      desc: "Nikmati konten hiburan terbaik di genggamanmu.",
      cta: "Tonton Sekarang",
    },
    {
      id: 6,
      img: "/slidder7.jpg",
      title: "Layanan Digital Unggulan",
      desc: "Semua layanan digital terbaik untuk hidup lebih mudah.",
      cta: "Pelajari Lebih Lanjut",
    },
  ];

  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const touchStartX = useRef(0);
  const touchMoveX = useRef(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (autoPlayInterval <= 0) return;
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, autoPlayInterval);
    return () => clearInterval(timerRef.current);
  }, [isPaused, autoPlayInterval, slides.length]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index]);

  function goTo(i) {
    setIndex(((i % slides.length) + slides.length) % slides.length);
  }
  function prev() {
    goTo(index - 1);
  }
  function next() {
    goTo(index + 1);
  }

  function onTouchStart(e) {
    touchStartX.current = e.touches[0].clientX;
    setIsDragging(true);
  }
  function onTouchMove(e) {
    touchMoveX.current = e.touches[0].clientX;
  }
  function onTouchEnd() {
    setIsDragging(false);
    const dx = touchStartX.current - touchMoveX.current;
    const threshold = 50;
    if (dx > threshold) next();
    else if (dx < -threshold) prev();
    touchStartX.current = 0;
    touchMoveX.current = 0;
  }

  const transformStyle = { transform: `translateX(-${index * 100}%)` };

  return (
    <section
      className="w-full bg-white flex justify-center"
      aria-roledescription="carousel"
    >
      <div
        className="relative w-full overflow-hidden"
        style={{
          maxWidth: "100%",
          height: `calc(${typeof heightDesktop === "string" ? heightDesktop : `${heightDesktop}`})`,
        }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className="h-full flex transition-transform duration-700 ease-in-out"
          style={transformStyle}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {slides.map((s) => (
            <div key={s.id} className="w-full flex-shrink-0 relative h-full">
           <img
  src={s.img}
  alt={s.title}
  className="w-full h-full object-cover xl:object-contain bg-white"
  draggable="false"
/>

              <div className="absolute inset-y-0 left-0 flex items-center pointer-events-none p-12 md:p-26 lg:p-35">
                <div className="pointer-events-auto max-w-3xl">
                  <h2 className="text-white text-2xl md:text-3xl lg:text-4xl font-extrabold leading-tight drop-shadow-lg">
                    {s.title}
                  </h2>
                  <p className="text-white/90 mt-4 text-base md:text-md max-w-xl drop-shadow-md">
                    {s.desc}
                  </p>
                  <div className="mt-6">
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="inline-block bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-3 rounded-full text-sm md:text-base"
                    >
                      {s.cta}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

<button
  onClick={prev}
  aria-label="Previous slide"
  className="hidden md:block absolute left-10 lg:left-20 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full"
>
  <svg className="w-4 h-4 text-gray-800" viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
  </svg>
</button>

<button
  onClick={next}
  aria-label="Next slide"
  className="hidden md:block absolute right-10 lg:right-20 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full"
>
  <svg className="w-4 h-4 text-gray-800" viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 6l6 6-6 6" />
  </svg>
</button>


        <div className="absolute left-0 right-0 bottom-6 flex justify-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => goTo(i)}
              className={`transition-all duration-200 ${
                i === index ? "bg-red-500 w-8 h-3 rounded-full" : "bg-white/60 w-3 h-3 rounded-full"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
