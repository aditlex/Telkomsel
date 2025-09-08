import React from "react";

export default function EntertainmentSection() {
  return (
    <section className="bg-[#0e0e0e] py-16 max-w-7xl mx-auto my-5">
      <div className="container mx-auto px-6 ">
        {/* Heading */}
        <h2 className="text-center text-white font-extrabold text-2xl md:text-3xl mb-10">
          Makin Seru dengan Telkomsel Entertainment
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <article className="col-span-1 md:col-span-2 rounded-xl  overflow-hidden relative bg-gray-800 shadow-lg">
            <div className="h-64 md:h-[300px] lg:h-[320px] relative">
              <img
                src="entertainment1.svg"
                alt="Telkomsel Video"
                className="object-cover w-full h-full"
                loading="lazy"
              />
            </div>

            <div className="bg-white p-2 md:p-3 rounded-b-xl">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h3 className="text-gray-900 font-bold text-lg md:text-xl">Telkomsel Video</h3>
                  <p className="text-sm text-gray-600 mt-1">Mulai dari</p>
                  <p className="text-2xl font-extrabold text-gray-900 mt-1">Rp25.000 <span className="text-base font-medium text-gray-500">/bulan</span></p>
                </div>

                <div className="flex-shrink-0">
                  <button
                    className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#e51b2d] text-white font-semibold shadow-md hover:brightness-95 transition"
                    aria-label="Selengkapnya"
                  >
                    Selengkapnya
                  </button>
                </div>
              </div>
            </div>
          </article>

          <div className="flex flex-col gap-6">
            <article className="relative rounded-xl overflow-hidden h-36 md:h-51 shadow-lg">
              <img src="entertainment2.svg" alt="Telkomsel Musik" className="object-cover w-full h-full" loading="lazy" />

              <div className="absolute inset-0 bg-black/20"></div>

              <div className="absolute left-6 bottom-4">
                <h4 className="text-white font-bold text-lg md:text-xl">Telkomsel Musik</h4>
              </div>

              <div className="absolute right-4 top-4">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M5 12h14" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M12 5l7 7-7 7" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </article>

         
            <article className="relative rounded-xl overflow-hidden h-36 md:h-51 shadow-lg">
              <img src="entertainment3.svg" alt="Top Up Paket Games Favoritmu" className="object-cover w-full h-full" loading="lazy" />

              <div className="absolute inset-0 bg-gradient-to-r from-[#b21f31]/70 to-[#ff4b86]/50"></div>

              <div className="absolute left-6 bottom-4">
                <h4 className="text-white font-bold text-lg md:text-xl">Top Up Paket Games Favoritmu</h4>
              </div>

              <div className="absolute right-4 top-4">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M5 12h14" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M12 5l7 7-7 7" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </article>
          </div>
        </div>


      </div>
    </section>
  );
}
