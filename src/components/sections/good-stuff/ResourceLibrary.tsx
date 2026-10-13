"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { StaggerReveal } from "@/components/motion/StaggerReveal";
import { categoryFilters, formatFilters, library, resources, useFilters, type Resource } from "@/content/good-stuff";
import { ResourceCard } from "./ResourceCard";

const FIELD = "flex h-9 items-center gap-2.5 rounded-[7px] border border-green bg-white p-[5px]";

const OPTIONS: Record<string, readonly { value: string; label: string }[]> = {
  category: categoryFilters,
  format: formatFilters.map((value) => ({ value, label: value })),
  use: useFilters.map((value) => ({ value, label: value })),
};

function matchesUse(resource: Resource, use: string) {
  if (!use) return true;
  if (use === "Both") return resource.uses.includes("Both");
  return resource.uses.includes(use as Resource["uses"][number]) || resource.uses.includes("Both");
}

/** Search + Category/Format/Use filters (40000553:369) over the card grid (40000551:340). */
export function ResourceLibrary() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [format, setFormat] = useState("");
  const [use, setUse] = useState("");
  const id = useId();

  const selected: Record<string, string> = { category, format, use };
  const setSelected: Record<string, (value: string) => void> = {
    category: setCategory,
    format: setFormat,
    use: setUse,
  };

  const q = query.trim().toLowerCase();
  const visible = new Set(
    resources
      .filter(
        (r) =>
          (!category || r.category === category) &&
          (!format || r.formats.includes(format)) &&
          matchesUse(r, use) &&
          (!q || `${r.title} ${r.body}`.toLowerCase().includes(q)),
      )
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
          {library.filters.map((f) => (
            <label key={f.id} className={`${FIELD} relative`}>
              <Image src={f.icon} alt="" width={24} height={24} className="size-6 shrink-0 object-contain p-px" />
              <select
                aria-label={f.label}
                value={selected[f.id]}
                onChange={(e) => setSelected[f.id](e.target.value)}
                className="min-w-0 flex-1 cursor-pointer appearance-none bg-transparent pr-8 text-body outline-none"
              >
                <option value="">{f.label}</option>
                {OPTIONS[f.id].map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <Image src={library.caret} alt="" width={24} height={24} className="pointer-events-none absolute right-[5px] size-6" />
            </label>
          ))}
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
