import Intro from "@/components/Intro";
import Contact from "@/components/sections/Contact";
import Service_A from "@/components/sections/Service_A";
import Service_B from "@/components/sections/Service_B";
import Service_C from "@/components/sections/Service_C";
import Service_D from "@/components/sections/Service_D";
import Location from "@/components/sections/Location";
import Footer from "@/components/sections/Footer";
import Header from "@/components/Header";

export default function Home() {
  return (
    <div>
      <Header />
      <Intro />
      <Service_C />
      <Service_B />
      <Service_D />
      <Service_A />
      <Contact />
      <Location />
      <Footer />
    </div>
  );
}
