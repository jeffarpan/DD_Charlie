import { SectionTitle } from "@/components/ui/SectionTitle";

/** Section title, bold kicker, then the body line (Figma: 20px under the title, then the paragraph). */
export function SectionIntro({ title, kicker, body }: { title: string; kicker: string; body: string }) {
  return (
    <div>
      <SectionTitle title={title} lead={<strong className="font-bold">{kicker}</strong>} />
      <p className="mt-5 text-body">{body}</p>
    </div>
  );
}
