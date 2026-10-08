"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { StaggerReveal } from "@/components/motion/StaggerReveal";
import { library, resources } from "@/content/good-stuff";
import { ResourceCard } from "./ResourceCard";

const FIELD = "flex h-9 items-center gap-2.5 rounded-[7px] border border-green bg-white p-[5px]";

/** Search + Category/Format/Use filters (40000553:369) over the card grid (40000551:340).
 *  Format/Use have no options in Figma yet, so they render disabled (PROGRESS open question). */
export function ResourceLibrary() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const id = useId();

  const q = query.trim().toLowerCase();
  const visible = new Set(
    resources
      .filter((r) => (!category || r.id === category) && (!q || `${r.title} ${r.body}`.toLowerCase().includes(q)))
      .map((r) => r.id),
  );

  return (
    <div className="flex flex-col gap-[60px]">
      <div role="search" className="flex flex-col gap-5">
        <label className={FIELD}>
          <span className="sr-only">{library.search.placeholder}</span>
          <Image src={library.search.icon} alt="" width={24} height={24} className="size-6 shrink-0" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={library.search.placeholder}
            className="min-w-0 flex-1 bg-transparent text-body outline-none placeholder:text-ink/40"
          />
        </label>
        <div className="grid gap-5 sm:grid-cols-3">
          {library.filters.map((f) => {
            const isCategory = f.id === "category";
            return (
              <label key={f.id} className={`${FIELD} relative`}>
                      <Image src={f.icon} alt="" width={24} height={24} className="size-6 shrink-0 object-contain p-px" />
                <select
                  aria-label={f.label}
                  disabled={!isCategory}
                  value={isCategory ? category : ""}
                  onChange={(e) => setCategory(e.target.value)}
                  className="min-w-0 flex-1 cursor-pointer appearance-none bg-transparent pr-8 text-body outline-none disabled:cursor-not-allowed"
                >
                  <option value="">{f.label}</option>
                  {isCategory &&
                    resources.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.title}
                      </option>
                    ))}
                </select>
                      <Image src={library.caret} alt="" width={24} height={24} className="pointer-events-none absolute right-[5px] size-6" />
              </label>
            );
          })}
        </div>
      </div>

      <StaggerReveal>
        <ul aria-describedby={`${id}-status`} className="grid gap-5 sm:grid-cols-2">
          {resources.map((r) => (
            <ResourceCard key={r.id} resource={r} hidden={!visible.has(r.id)} />
          ))}
        </ul>
        <p id={`${id}-status`} aria-live="polite" className="sr-only">
          {visible.size} / {resources.length}
        </p>
      </StaggerReveal>
    </div>
  );
}
