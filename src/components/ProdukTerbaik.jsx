"use client";
import { useState } from "react";

export default function ProdukTerbaik() {
  const [activeTab, setActiveTab] = useState("Mobile");

  const tabs = ["Mobile", "Home"];

  const data = {
    Mobile: [
      { img: "/mobile1.png", title: "SIMPATI", subtitle: "Mulai dari", price: "Rp35.000", desc: "Kuota Hingga 400GB" },
      { img: "/mobile2.png", title: "Halo", subtitle: "Mulai dari", price: "Rp80.000", desc: "Kuota hingga 850GB" },
      { img: "/mobile3.png", title: "by.U", subtitle: "Mulai dari", price: "Rp35.000", desc: "Masa Aktif Selamanya" },
    ],
    Home: [
      { img: "/home1.png", title: "Mulai terhubung dengan Telkomsel One", desc: "Solusi konektivitas di dalam & luar rumah" },
      { img: "/home2.png", title: "Cek beragam pilihan paket IndiHome", desc: "Penuhi kebutuhan internet & hiburanmu" },
      { img: "/home3.png", title: "Lebih untung, internet pakai EZnet Wireless", desc: "Modem WiFi praktis tanpa batas kuota" },
      { img: "/home4.png", title: "Praktisnya langganan IndiHome", desc: "Daftar & kelola IndiHome via MyTelkomsel" },
    ],
  };


  const gridColsClass = activeTab === "Mobile" ? "md:grid-cols-3" : "md:grid-cols-4";

  return (
    <section className="bg-white py-1">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-extrabold text-[#0b2b54] text-center mb-6">
          Produk Terbaik Telkomsel
        </h2>

        <div className="flex justify-center space-x-10 border-b mb-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-2 font-semibold ${
                activeTab === tab ? "text-[#0b2b54] border-b-2 border-[#0b2b54]" : "text-gray-400"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto no-scrollbar md:overflow-visible">
          <div className="flex md:justify-center">
         
            <div className={`flex gap-6 w-max ${gridColsClass} md:gap-8 md:w-fit`}>
              {data[activeTab].map((item, idx) => (
                <div
                  key={idx}
                  className="min-w-[360px] md:min-w-80 min-h-80 relative rounded-2xl overflow-hidden shadow-md flex flex-col justify-between snap-center"
                  style={{
                    backgroundImage: `url(${item.img})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <div className="p-6 text-white flex-1">
                    <h3 className="text-lg md:text-xl font-bold leading-snug">
                      {item.title}
                    </h3>

                    {item.subtitle && (
                      <p className="mt-3 text-sm md:text-base">
                        <span className="text-sm opacity-90">{item.subtitle} </span>
                        <span className="block text-lg font-extrabold">{item.price}</span>
                      </p>
                    )}

                    {item.desc && <p className="mt-4 text-sm md:text-base">{item.desc}</p>}
                  </div>

                  <div className="p-6">
                    <button className="bg-white text-red-600 font-bold rounded-full px-6 py-3 w-full shadow-sm">
                      Selengkapnya
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <style jsx>{`
            .no-scrollbar::-webkit-scrollbar { display: none; }
            .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
          `}</style>
        </div>
      </div>
    </section>
  );
}
