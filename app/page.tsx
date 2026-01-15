
import Header from "@/components/sections/Header";
import LoveMessages from "@/components/sections/LoveMessages";
import ThisOrThatGame from "@/components/sections/ThisOrThatGame";
import SmileGenerator from "@/components/sections/SmileGenerator";
import VirtualHug from "@/components/sections/VirtualHug";
import SelfCareReminders from "@/components/sections/SelfCareReminders";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-soft-gradient overflow-x-hidden">
      <Header />
      <LoveMessages />
      <ThisOrThatGame />
      <SmileGenerator />
      <VirtualHug />
      <SelfCareReminders />
      <Footer />
    </main>
  );
}
