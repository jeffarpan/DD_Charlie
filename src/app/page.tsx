import { HomeHero } from "@/components/sections/home/HomeHero";
import { CardsStage } from "@/components/sections/home/CardsStage";
import { WaysFlow } from "@/components/sections/home/WaysFlow";
import { HomeStatic } from "@/components/sections/home/HomeStatic";

export default function HomePage() {
  return (
    <main>
      <HomeHero />
      <CardsStage />
      <WaysFlow />
      <HomeStatic />
    </main>
  );
}
