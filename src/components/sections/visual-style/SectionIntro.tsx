import { SectionTitle } from "@/components/ui/SectionTitle";
import { StaggerReveal } from "@/components/motion/StaggerReveal";

/** Section title + multi-paragraph lead (Figma: 20px under the title, empty line between paragraphs). */
export function SectionIntro({ title, lead }: { title: string; lead: readonly string[] }) {
  return (
    <div>
      <SectionTitle title={title} />
      <StaggerReveal className="mt-5 text-body">
        {lead.map((p, i) => (
          <p key={i} data-reveal className={i > 0 ? "mt-[1.4em]" : undefined}>
            {p}
          </p>
        ))}
      </StaggerReveal>
    </div>
  );
}
