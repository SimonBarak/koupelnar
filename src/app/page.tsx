//import PostItem from "@/components/postItem";
import Intro from "@/components/Intro";
import Contact from "@/components/Sections/Contact";
import Examples from "@/components/Sections/Examples";
//import Prices from "@/components/Sections/Prices";
import Services from "@/components/Sections/Services";
import About from "@/components/Sections/About";
export const metadata = {
  title: "Simon Barak",
  description: "Personal portfolio website",
};

export default function Home() {
  return (
    <div>
      <Intro />
      <Services />
      <Examples />
      <About />
      <Contact />
      {/* <Prices /> */}
    </div>
  );
}
