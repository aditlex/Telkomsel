
import TopBanner from "@/components/TopBanner";
import TopSlider from "@/components/TopSlider";
import PembelianSection from "@/components/PembelianSection";
import VideoSection from "@/components/VideoSection";
import PromoSlider from "@/components/PromoSlider";
import RoaMax from "@/components/RoaMax";
import Question from "@/components/Question";
import Tshop from "@/components/Tshop";
import ProdukTerbaik from "@/components/ProdukTerbaik";
import DownloadSection from "@/components/Download";
import EntertainmentSection from "@/components/Entertainment";
import TrendingSection from "@/components/Trending";
import Berita from "@/components/Berita";
import TelkomselFooter from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-white">
    <TopBanner />
    <TopSlider />
    <PembelianSection />
    <VideoSection />
    <PromoSlider />
    <RoaMax />
    <Question />
    <Tshop />
    <ProdukTerbaik />
    <DownloadSection />
    <EntertainmentSection />
    <TrendingSection />
    <Berita />
    <TelkomselFooter />
    </div>
  );
}
