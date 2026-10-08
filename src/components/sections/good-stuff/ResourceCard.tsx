import Image from "next/image";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { SvgMask } from "@/components/ui/SvgMask";
import { library, type Resource } from "@/content/good-stuff";

const ARROW = { src: "/images/icons/arrow-left.svg", ratio: 1 };

/** Library card (e.g. 40000554:425): 250px image · 32 gap · title/badge, body, "View More →". */
export function ResourceCard({ resource, hidden }: { resource: Resource; hidden: boolean }) {
  return (
    <li data-reveal hidden={hidden} className="list-none">
      <TransitionLink
        href={resource.href}
        className="group/card flex h-full flex-col gap-8 overflow-hidden rounded-card bg-white transition-[translate] duration-500 ease-out-expo hover:-translate-y-1 focus-visible:-translate-y-1"
      >
        <div className="relative h-[250px] overflow-hidden">
          <Image
            src={resource.image}
            alt={resource.alt}
            fill
            sizes="(min-width: 1024px) 404px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out-expo group-hover/card:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col gap-5 px-[30px] pb-[30px]">
          <div className="flex items-start justify-between gap-sm">
            <h3 className="pt-[3px] font-serif text-[20px] leading-[0.89]">{resource.title}</h3>
            <span className="shrink-0 rounded-[30px] border border-green bg-light-1 px-xs py-px text-body-3 font-medium text-green">
              {resource.count} items
            </span>
          </div>
          <p className="flex-1 text-body">{resource.body}</p>
          <span className="inline-flex items-center gap-xs text-label font-bold">
            {library.viewMore}
            <SvgMask
              {...ARROW}
              className="size-[18px] -scale-x-100 text-orange transition-transform duration-500 ease-out-expo group-hover/card:translate-x-1"
            />
          </span>
        </div>
      </TransitionLink>
    </li>
  );
}
