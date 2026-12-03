import { Nav } from "@/components/Nav";
import { SmoothScroll } from "@/components/SmoothScroll";
import { DataSatelit } from "@/sections/DataSatelit";
import { Footer } from "@/sections/Footer";
import { Hero } from "@/sections/Hero";
import { Kawasan } from "@/sections/Kawasan";
import { Kelayakan } from "@/sections/Kelayakan";
import { Membaca } from "@/sections/Membaca";
import { Mitigasi } from "@/sections/Mitigasi";
import { Paket } from "@/sections/Paket";
import { Potensi } from "@/sections/Potensi";
import { Proyeksi } from "@/sections/Proyeksi";
import { Saran } from "@/sections/Saran";
import { Satwa } from "@/sections/Satwa";
import { Senja } from "@/sections/Senja";
import { Warga } from "@/sections/Warga";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <Senja />
        <div className="night-descent">
          <Kawasan />
          <Membaca />
          <DataSatelit />
          <Warga />
        </div>
        <Proyeksi />
        <Satwa />
        <Potensi />
        <Paket />
        <Kelayakan />
        <Mitigasi />
        <Saran />
      </main>
      <Footer />
    </>
  );
}
