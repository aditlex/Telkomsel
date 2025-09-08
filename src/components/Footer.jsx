"use client";
import React, { useState } from 'react';

export default function TelkomselFooter() {
  const productLinks = [
    'SIMPATI','Telkomsel Halo','by.U','Roaming','Telkomsel Orbit','Bundling','5G','Telkomsel One'
  ];
  const digitalLinks = ['Video','Games','Musik','Kuncie','Rewards','LinkAja','Aplikasi Kami','Layanan Tambahan'];
  const paymentLinks = ['Isi Ulang Pulsa','Transfer Pulsa','Bayar Tagihan','LinkAja','Mobile Banking'];
  const helpLinks = ['Pusat Bantuan','Hubungi Kami','Kendala Internet','Temukan GraPARI'];
  const rewardLinks = ['Katalog POIN','Mobile Coupons'];
  const aboutLinks = ['Profil','Kontribusi','Inovasi','Hubungan Investor','Karir','Media'];

  const groupsRow1 = [productLinks, digitalLinks, paymentLinks];
  const groupsRow2 = [helpLinks, rewardLinks, aboutLinks];

  const [openIndex, setOpenIndex] = useState(null);
  const toggle = (idx) => setOpenIndex(openIndex === idx ? null : idx);

  return (
    <footer className="relative bg-white text-[#05243a] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 w-[70%] h-full z-0"
        style={{
          backgroundImage: "url('bg.svg')",
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'contain',
          backgroundPosition: 'left top',
          opacity: 0.08,
        }}
      />

      <div className="max-w-screen-xl mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">


          <div className="lg:col-span-4">
            <h4 className="font-semibold mb-4">Lakukan lebih di MyTelkomsel</h4>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
              <img src="telkom.svg" alt="telkom" className="w-12 h-12 flex-shrink-0" />

              <div>
                <div className="flex gap-2 items-center mb-2">
                  <img src="playstore.svg" alt="playstore" className="h-10" />
                  <img src="appstore.svg" alt="appstore" className="h-10" />
         
                </div>
                         <img src="appgallery.svg" alt="appgallery" className="h-10" />
                <div className="h-1" />
              </div>
            </div>

            <hr className="border-gray-200 my-6" />

            <h5 className="font-semibold mb-4">Tetap terhubung dengan kami</h5>
            <div className="flex gap-4 flex-wrap items-center">
              <img src="Facebook.svg" alt="facebook" className="w-6 h-6" />
              <img src="x-twitter.svg" alt="x" className="w-6 h-6" />
              <img src="youtube.svg" alt="youtube" className="w-6 h-6" />
              <img src="instagram.svg" alt="instagram" className="w-6 h-6" />
              <img src="linkedin.svg" alt="linkedin" className="w-6 h-6" />
              <img src="telegram.svg" alt="telegram" className="w-6 h-6" />
              <img src="tiktok.svg" alt="tiktok" className="w-6 h-6" />
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">


              {[...groupsRow1, ...groupsRow2].map((group, idx) => {
                const title =
                  idx === 0 ? 'Pilihan Produk'
                  : idx === 1 ? 'Layanan Digital'
                  : idx === 2 ? 'Kemudahan Pembayaran'
                  : idx === 3 ? 'Dapatkan Bantuan'
                  : idx === 4 ? 'Nikmati Reward'
                  : 'Tentang Kami';

                return (
                  <div key={title} className="">

                    <button
                      onClick={() => toggle(idx)}
                      className="w-full flex items-center justify-between md:hidden bg-transparent py-3 px-2 border-b border-gray-100"
                      aria-expanded={openIndex === idx}
                      aria-controls={`group-${idx}`}
                    >
                      <span className="font-semibold">{title}</span>
                      <svg className={`w-5 h-5 transform transition-transform ${openIndex === idx ? 'rotate-180' : 'rotate-0'}`} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 8L10 13L15 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>

                    <h6 className="hidden md:block font-semibold mb-3">{title}</h6>

                    <ul
                      id={`group-${idx}`}
                      className={`text-sm text-gray-600 mt-3 md:mt-0 ${openIndex === idx ? 'block' : 'hidden'} md:block`}
                    >
                      {group.map((l) => (
                        <li key={l} className="py-1">{l}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}

            </div>
          </div>

        </div>

        <div className="mt-10 text-xs text-gray-400">&copy; {new Date().getFullYear()} Telkomsel</div>
      </div>
      <div className='bg-blue-950 p-10 flex justify-around items-center'>
        <h1 className='text-white'>© PT Telekomunikasi Selular, 2025.</h1>
        <div className='flex gap-10'>
        <h1  className='text-white'>Privacy Policy</h1>
        <h1  className='text-white'>Terms and Conditions</h1>
        <h1  className='text-white'>Contact Us</h1>
        </div>

      </div>
    </footer>
  );
}
