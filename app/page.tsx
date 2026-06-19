"use client";

import { useState, useCallback } from "react";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HorizontalScroll from "@/components/HorizontalScroll";
import Statement from "@/components/Statement";
import Gallery from "@/components/Gallery";
import Clients from "@/components/Clients";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [heroReady, setHeroReady] = useState(false);

  const handleLoaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  return (
    <>
      <Loader onComplete={handleLoaderComplete} />
      <Navbar />
      <main>
        <Hero animate={heroReady} />
        <HorizontalScroll />
        <Statement />
        <Gallery />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
