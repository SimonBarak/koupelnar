import Intro from "@/components/Intro";
import Contact from "@/components/Sections/Contact";
import Service_A from "@/components/Sections/Service_A";
import Service_B from "@/components/Sections/Service_B";
import Location from "@/components/Sections/Location";
// import About from "@/components/Sections/About";

export const metadata = {
  title: "Rekonstrukce a návrhy koupelen | Šimon Bařák – Ostrava",
  description:
    "Navrhuji a realizuji koupelny v Ostravě a okolí. Důraz na kvalitní řemeslo, precizní provedení a nadčasový design. Kontaktujte Šimona Bařáka.",
};

export default function Home() {
  return (
    <div>
      <Intro />
      <Service_A />
      <Service_B />
      <Location />
      <Contact />
      {/* <About /> */}
      {/* <Prices /> */}
    </div>
  );
}
