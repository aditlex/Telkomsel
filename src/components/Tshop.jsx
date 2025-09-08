"use client"
import { useState } from 'react'

export default function TShopShowcase() {
  const categories = ['All', 'Device', 'Accessories', 'Orbit']
  const [active, setActive] = useState('All')

  const imagesByCategory = {
    All: ['all1.png','all2.png','all3.png','all4.png','all5.png'],
    Device: ['device1.png','device2.png','device3.png','device4.png','device5.png'],
    Accessories: ['accessories1.png','accessories2.png','accessories3.png','accessories4.png','accessories5.png'],
    Orbit: ['orbit1.png','orbit2.png']
  }

  const productMeta = {
    'all1.png': {title: 'iPhone 16 Pro, Titanium Hitam', price: 'Rp 20.799.000'},
    'all2.png': {title: 'iPhone 16 Pro, Titanium Gurun', price: 'Rp 17.799.000'},
    'all3.png': {title: 'iPhone 16, Hitam', price: 'Rp 13.799.000'},
    'all4.png': {title: 'iPhone 16, Pink', price: 'Rp 13.799.000'},
    'all5.png': {title: 'iPhone 15, Hitam', price: 'Rp 17.299.000'},
    'device1.png': {title: 'Device A', price: 'Rp 1.999.000'},
    'device2.png': {title: 'Device B', price: 'Rp 2.499.000'},
    'device3.png': {title: 'Device C', price: 'Rp 899.000'},
    'device4.png': {title: 'Device D', price: 'Rp 3.299.000'},
    'device5.png': {title: 'Device E', price: 'Rp 4.199.000'},
    'accessories1.png': {title: 'Case Silicone', price: 'Rp 199.000'},
    'accessories2.png': {title: 'Charger Fast', price: 'Rp 299.000'},
    'accessories3.png': {title: 'Earbuds', price: 'Rp 599.000'},
    'accessories4.png': {title: 'Tempered Glass', price: 'Rp 79.000'},
    'accessories5.png': {title: 'Powerbank', price: 'Rp 449.000'},
    'orbit1.png': {title: 'Orbit Mini A', price: 'Rp 399.000'},
    'orbit2.png': {title: 'Orbit Mini B', price: 'Rp 549.000'}
  }

  const images = imagesByCategory[active] || []

  return (
    <div className="min-h-screen bg-white py-10 px-6 md:px-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-2xl md:text-3xl font-extrabold text-[#0b3863] mb-10">TShop Your All Digital Needs Solution</h2>

<div className="overflow-x-auto no-scrollbar mb-8">
  <div className="flex space-x-6 justify-center md:justify-center">
    {categories.map((cat) => {
      const isActive = cat === active
      return (
        <button
          key={cat}
          onClick={() => setActive(cat)}
          className={`whitespace-nowrap px-6 py-3 rounded-2xl border shadow-sm text-sm font-semibold focus:outline-none transition-all ${
            isActive
              ? 'relative'
              : 'bg-white text-gray-300 border-gray-200'
          }`}
        >
          <div
            className={`relative z-10 ${
              isActive ? 'text-[#0b3863]' : 'text-gray-300'
            }`}
          >
            {cat}
          </div>
          {isActive && (
            <span
              className="absolute inset-0 rounded-2xl -z-10 bg-gradient-to-r from-red-500 to-orange-400 p-[2px]"
              aria-hidden
            />
          )}
        </button>
      )
    })}
  </div>

  <style jsx>{`
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none; /* IE dan Edge */
      scrollbar-width: none; /* Firefox */
    }
  `}</style>
</div>

<div className="overflow-x-auto -mx-6 px-6 no-scrollbar">
  <div className="flex md:grid md:grid-cols-5 gap-6 items-start min-w-max md:min-w-0">
    {images.map((img, idx) => {
      const meta = productMeta[img] || {title: `Product ${idx+1}`, price: 'Rp 0'}
      const slug = `${active.toLowerCase()}-${idx+1}`
      return (
        <a key={img} href={`/product/${slug}`} className="block w-60 md:w-auto flex-shrink-0 md:flex-shrink">
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-transform transform hover:-translate-y-1" aria-label={meta.title}>
            <div className="p-6 bg-gray-50 flex items-center justify-center h-60">
              <img src={`/${img}`} alt={meta.title} className="max-h-full object-contain" />
            </div>
            <div className="p-4 bg-gray-100">
              <h3 className="font-semibold text-sm md:text-base text-gray-800 mb-3">{meta.title}</h3>
              <div className="font-bold text-red-600">{meta.price}</div>
            </div>
          </div>
        </a>
      )
    })}
  </div>

  <style jsx>{`
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;  /* IE dan Edge */
      scrollbar-width: none;     /* Firefox */
    }
  `}</style>
</div>


        <div className="mt-12 text-center">
          <a href={`https://www.telkomsel.com/shops/bundling/home/all?utm_source=wec&utm_medium=tshop&utm_campaign=device-bundling`} className="inline-block text-[#0b57a6] font-semibold">Lihat Semua</a>
        </div>
      </div>
    </div>
  )
}
