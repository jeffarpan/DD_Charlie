import { cards, ways } from "@/content/home";
import { HomeCard } from "./HomeCard";
import { PrincipleCards } from "./PrincipleCards";

/** prefers-reduced-motion version of the cards + "ways to use it" sections: no pinning, content in flow. */
export function HomeStatic() {
  return (
    <div className="hidden motion-reduce:block">
      <section className="flex flex-col gap-[88px] px-gutter pt-[88px] pb-[88px] lg:px-[6.11vw]">
        {cards.map((card) => (
          <HomeCard key={card.id} card={card} flow />
        ))}
      </section>
      <section className="pt-10 pb-[88px]">
        <h2 className="px-gutter text-right font-serif text-[clamp(56px,14.58vw,210px)] leading-[0.89]">{ways.headline}</h2>
        <p className="mt-10 px-gutter text-center text-[20px] leading-[32px] lg:mt-[84px]">{ways.subline}</p>
        <PrincipleCards className="mt-[84px] px-gutter" />
      </section>
    </div>
  );
}
