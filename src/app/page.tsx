import Testimonials from "@/components/sections/Testimonials";
import Navbar from "@/components/navigation/Navbar";
import Hero from "@/components/sections/Hero";
import Categories from "@/components/sections/Categories";
import Featured from "@/components/sections/Featured";
import WhyUs from "@/components/sections/WhyUs";
import Stats from "@/components/sections/Stats";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Categories />
        <Featured />
        <WhyUs />
	 <Testimonials />
        <Stats />
      </main>

     <Footer />
    </>
  );
}