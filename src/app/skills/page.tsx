import { Section, Tags } from "@/components/ui";
import { skills } from "@/data/skills";

export const metadata = { title: "Skills | Wajid Rao", description: "Programming, web, AI and database skills." };
export default function Skills() {
  return (<>
    <Section id="skills" title="Technical skills">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{Object.entries(skills).map(([k, v]) => <div key={k} className="card space-y-3"><h3 className="text-xl">{k}</h3><Tags items={v} /></div>)}</div>
    </Section>
  </>);
}
