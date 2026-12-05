import Image from "next/image";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Impact from "@/components/Impact";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import CaseStudy from "@/components/CaseStudy";
import Reviews from "@/components/Reviews";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";



export default function Home() {
  return (
   <>
   <Navbar/>
   <Hero/>
   <About/>
   <Gallery/>
   <CaseStudy/>
   <Reviews/>
   <Faq/>
   <Impact/>
   <Contact/>
   <Footer/>
   </>
  );
}
