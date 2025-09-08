import React from "react";

export default function DownloadSection() {
  return (
    <section className="w-full flex justify-center items-center py-10 px-4 bg-white">
        <a href="https://play.google.com/store/apps/details?id=com.telkomsel.telkomselcm&hl=id&pli=1" target="_blank">
      <div className="max-w-6xl w-full flex justify-center">
        <picture>

          <source srcSet="/downloadM.png" media="(max-width: 768px)" />

          <img
            src="/download.png"
            alt="Download"
            className="w-full h-auto object-contain"
          />
        </picture>
      </div>
      </a>
    </section>
  );
}
