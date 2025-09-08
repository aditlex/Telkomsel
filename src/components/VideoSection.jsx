export default function VideoSection() {
    return (
        <div className="bg-white flex-col justify-center  items-center px-15">
            <div className=" w-[80%] flex flex-col justify-center items-center mx-auto">
                <h1 className="text-xl lg:text-5xl font-bold text-black mt-10 lg:mt-20 mb-10 lg:mb-20 text-center">
                    Telkomsel Menembus Batas, Menghubungkan Masa Depan
                </h1>
            </div>
           <div className="flex justify-center items-center relative max-w-6xl h-auto mx-auto bg-red-600 rounded-2xl">

  <a href="https://youtu.be/1-rDR0qKHl0?si=t07j0ogCWVjG5aXt" target="_blank" className="w-full h-full ">
  <div className="relative group w-full h-full">
    <img
      src="thumbnail.svg"
      alt="Thumbnail"
      className="w-full h-full object-cover rounded-lg transform transition-transform duration-300 group-hover:translate-x-5 group-hover:translate-y-5 max-w-6xl"
    />


    <button className="absolute inset-0 flex justify-center items-center w-full h-full cursor-pointer">
      <div className="bg-red-600 rounded-full w-20 h-20 flex justify-center items-center transform transition-transform duration-300 group-hover:translate-x-5 group-hover:translate-y-5 hover:bg-red-700 ">
        <svg
          className="w-8 h-8 text-white"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M5 3v18l15-9-15-9z" />
        </svg>
      </div>
    </button>
  </div>
  </a>
</div>


        </div>
    );
}