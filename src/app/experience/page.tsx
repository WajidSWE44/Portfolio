import { Section, Tags } from "@/components/ui";
import { experience } from "@/data/experience";

export const metadata = { title: "Experience | Wajid Rao", description: "Internship and fellowship experience." };
export default function Experience() {
  return (<>
    <Section id="experience" title="Experience">
      <ol className="space-y-8 border-l-2 border-violet pl-6">{experience.map((e) => <li key={e.role} className="space-y-3">
        <p className="text-lime">{e.dates}</p><h3 className="text-2xl">{e.role}</h3><p>{e.org}</p><p className="text-mute">{e.text}</p>
        <ul className="list-disc pl-5">{e.points.map((p) => <li key={p}>{p}</li>)}</ul><Tags items={e.tech} /></li>)}</ol>
    </Section>
  </>);
}
