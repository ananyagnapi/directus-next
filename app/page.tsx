import Image from "next/image";
import Navbar from "@/app/components/navbar";
import Whatweprovide from "@/app/components/whatweprovide";
import Specialise from "@/app/components/specialise";
import Geospecialise from "@/app/components/geospecialize";
import HowWeWork from "@/app/components/howwework";
import WhyChooseUs from "@/app/components/whychooseus";
import Footer from "@/app/components/footer";

export default function Home() {
  return (
    <div>
      <Navbar />
      {/* <Specialize /> */}
      <Specialise />
      <Geospecialise />
      <Whatweprovide />
      <HowWeWork />
      <WhyChooseUs />
      <Footer />
    </div>
  );
}
