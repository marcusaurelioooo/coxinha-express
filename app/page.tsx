import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Sobre } from "@/components/Sobre";
import { Cardapio } from "@/components/Cardapio";
import { Festa } from "@/components/Festa";
import { Galeria } from "@/components/Galeria";
import { Revenda } from "@/components/Revenda";
import { Onde } from "@/components/Onde";
import { Faq } from "@/components/Faq";
import { Contato } from "@/components/Contato";
import { Footer } from "@/components/Footer";
import { WhatsAppFlutuante } from "@/components/WhatsAppFlutuante";
import { VoltarTopo } from "@/components/VoltarTopo";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Sobre />
        <Cardapio />
        <Festa />
        <Galeria />
        <Revenda />
        <Onde />
        <Faq />
        <Contato />
      </main>
      <Footer />
      <WhatsAppFlutuante />
      <VoltarTopo />
    </>
  );
}
