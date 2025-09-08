import React from "react";


function FeatureCard({ icon, title, text }) {
  return (
    <div className="h-full">

      <div className="relative bg-white rounded-2xl shadow-lg p-8 pt-14 flex flex-col items-center text-center h-full">

        <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
          <img src={icon} alt="icon" className="w-30 h-30" />
        </div>


        <h3 className="mt-5 text-lg md:text-xl font-bold text-[#0b2b54] leading-snug">
          {title}
        </h3>


        <p className="mt-4 text-sm md:text-base text-gray-500 max-w-[36rem]">
          {text}
        </p>
      </div>
    </div>
  );
}

export default function WhyTelkomselCards() {
  const features = [
    {
      icon: "/quest1.svg",
      title: "Paket Terjangkau dan Fleksibel",
      text:
        "Paket data, telepon, dan SMS, mulai harian hingga bulanan dengan harga terjangkau",
    },
    {
      icon: "/quest2.svg",
      title: "Jaringan Terluas dan Terkuat",
      text:
        "Di dalam negeri ataupun luar negeri, jaringan Telkomsel sudah pasti terpercaya paling aman untuk Anda!",
    },
    {
      icon: "/quest3.svg",
      title: "Promo dan Bonus Menarik",
      text:
        "Bonus kuota internet, diskon pembelian paket, hingga reward melalui program loyalitas yang memberikan nilai lebih",
    },
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#0b2b54]">
            Kenapa Harus Gunakan Telkomsel?
          </h2>
        </div>

 
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {features.map((f, idx) => (
            <FeatureCard key={idx} icon={f.icon} title={f.title} text={f.text} />
          ))}
        </div>
      </div>
    </section>
  );
}
