export default function PembelianSection() {
  return (
    <div className="bg-white ">
      <div className="bg-[#fff] flex justify-center py-8 px-4">
        <div className="bg-white py-8 px-4 w-full max-w-5xl text-center rounded-2xl ">
          <div className="flex flex-wrap justify-center gap-6 mt-20">
            <div className="flex flex-col items-center gap-2 w-[40%] sm:w-[30%] md:w-[22%]">
              <img
                src="esim.svg"
                alt=""
                className="p-3 sm:p-5 bg-white border border-gray-300 shadow-md shadow-gray-400 rounded-2xl w-19 h-19 sm:w-22 sm:h-22 object-contain"
              />
              <h1 className="text-xs sm:text-sm font-black text-black">
                Beli eSIM
              </h1>
            </div>

            <div className="flex flex-col items-center gap-2 w-[40%] sm:w-[30%] md:w-[22%]">
              <img
                src="perdana.svg"
                alt=""
                className="p-3 sm:p-5 bg-white border border-gray-300 shadow-md shadow-gray-400 rounded-2xl w-19 h-19 sm:w-22 sm:h-22 object-contain"
              />
              <h1 className="text-xs sm:text-sm font-black text-black">
                Beli Kartu Perdana
              </h1>
            </div>

            <div className="flex flex-col items-center gap-2 w-[40%] sm:w-[30%] md:w-[22%]">
              <img
                src="pulsa10k.svg"
                alt=""
                className="p-3 sm:p-5 bg-white border border-gray-300 shadow-md shadow-gray-400 rounded-2xl w-19 h-19 sm:w-22 sm:h-22 object-contain"
              />
              <h1 className="text-xs sm:text-sm font-black text-black">
                Beli Pulsa Mulai 10k
              </h1>
            </div>

            <div className="flex flex-col items-center gap-2 w-[40%] sm:w-[30%] md:w-[22%]">
              <img
                src="belipaket.svg"
                alt=""
                className="p-3 sm:p-5 bg-white border border-gray-300 shadow-md shadow-gray-400 rounded-2xl w-19 h-19 sm:w-22 sm:h-22 object-contain"
              />
              <h1 className="text-xs sm:text-sm font-black text-black">
                Beli Paket Internet
              </h1>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center py-4 mt-20">
        <div className="relative bg-gradient-to-r from-[#001122] to-[#446e91] w-[90%] lg:w-[75%] h-65 lg:h-30 flex ">
          <img src="SimpatiHand.svg" alt="" className="-mt-0 lg:-mt-10" />
          <div className="flex flex-col lg:flex-row">
          <div className="max-w-2xl flex justify-center my-auto px-4">
            <h1 className="text-3xl text-white font-bold">
              Kirim kouta orang tersayang, mulai Rp10 ribu aja
            </h1>
          </div>
          <a href="https://www.telkomsel.com/shops/promo/berbagikebahagiaan" target="_blank">
          <div className="flex items-center h-full justify-end">
            <div className="w-[1px] h-[60] m-5 bg-white "></div>

            <h1 className="text-white text-xl fonts-extralight">
              {" "}
              Selengkapnya{" "}
            </h1>
             <button
  aria-label="Next slide"
  className="ml-2 top-1/2 bg-white/90 hover:bg-white p-1 rounded-full transform transition-transform duration-300 hover:translate-x-2 mx-3"
>
  <svg className="w-4 h-4 text-gray-800" viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 6l6 6-6 6" />
  </svg>
</button>

          </div>
          </a>
          </div>
        </div>
      </div>
      <div className="flex justify-center">
        <div className="w-60 h-2 mt-20 rounded-xl m-5 bg-red-600 "></div>
        </div>
    </div>
  );
}
