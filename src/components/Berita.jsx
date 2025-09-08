import React from "react";


export default function TelkomselNewsLayout() {
  const items = [
    {
      img: "berita1.svg",
      date: "10 Mar 2025",
      title: "Cari Paket IndiHome Termurah? Ini Daftarnya!",
      category: "Telecommunication",
      views: "—",
    },
    {
      img: "berita2.svg",
      date: "27 Nov 2024",
      title: "Cara Beli Paket Internet Telkomsel Termudah Lewat...",
      category: "Telecommunication",
      views: "202",
    },
    {
      img: "berita3.svg",
      date: "20 Nov 2024",
      title: "Beli Paket Internet Bulanan Termurah Telkomsel Ada...",
      category: "Telecommunication",
      views: "297",
    },
    {
      img: "berita4.svg",
      date: "10 Mar 2025",
      title: "Ini Harga Terbaru Paket IndiHome Internet Only 2025",
      category: "Telecommunication",
      views: "—",
    },
    {
      img: "berita5.svg",
      date: "13 Nov 2024",
      title: "Paket Super Seru Telkomsel, Kuota Gede Harga Aman di...",
      category: "Telecommunication",
      views: "5753",
    },
  ];

  return (
    <section className="py-16 bg-white">

      <div className="max-w-screen-xl mx-auto px-6">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-[#05243a] mb-12">
          Berita Terkini di Telkomsel
        </h2>


        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {items.map((it, idx) => (

            <article
              key={idx}
              className="flex flex-col bg-white h-full"
            >

              <div className="overflow-hidden rounded-xl">
                <img
                  src={`${it.img}`}
                  alt={it.title}
                  className="w-full h-44 md:h-40 lg:h-36 object-cover rounded-xl"
                />
              </div>

   
              <div className="mt-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-2">{it.date}</p>
                  <h3 className="text-base md:text-lg font-semibold text-[#05243a] leading-tight">
                    {it.title}
                  </h3>
                </div>

                <div className="mt-4 flex items-center text-sm text-gray-500">
                  <span className="mr-3">{it.category}</span>
                  <span className="mx-2">•</span>
                  <img src={`eye.svg`} alt="views" className="w-4 h-4 mr-2 inline-block" />
                  <span>{it.views}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
