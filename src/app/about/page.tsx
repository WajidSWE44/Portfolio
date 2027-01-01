import { Section } from "@/components/ui";
import { education } from "@/data/education";
import { certifications } from "@/data/certifications";
const ext = { target: "_blank", rel: "noopener noreferrer" };
export const metadata = { title: "About | Wajid Rao", description: "Background, education and certifications of Rao Wajid Ali." };
export default function About() {
  return (<>
    <Section id="about" title="About me">
      <div className="grid gap-8 md:grid-cols-[1.5fr_1fr]">
        <p className="font-head text-2xl leading-relaxed">I build web applications and AI-powered features that solve business problems. My experience includes client projects at Incology Systems, across billing, inventory and dashboard software, and model development in a machine learning fellowship.</p>
        <dl className="card grid gap-3">{[["Name","Rao Wajid Ali"],["Focus","Full-stack and AI engineering"],["Recent role","Software Development Intern, Incology Systems"],["Location","From Nawabshah"]].map(([k, v]) => <div key={k}><dt className="text-sm text-mute">{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
    </Section>
    <Section id="education" title="Education">
      {education.map((e) => <div key={e.school} className="card"><h3 className="text-2xl">{e.school}</h3><p>{e.degree}</p><p className="text-mute">{e.dates}. {e.location}.</p></div>)}
    </Section>
    <Section id="certifications" title="Certifications">
      <div className="grid gap-5 md:grid-cols-3">{certifications.map((c) => <div key={c.title} className="card space-y-2"><h3 className="text-lg">{c.title}</h3><p className="text-mute">{[c.issuer, c.date].filter(Boolean).join(", ")}</p>
        {c.file && <a href={c.file} className="mr-4 text-lime" {...ext}>Certificate</a>}{c.link && <a href={c.link} className="text-lime" {...ext}>Verify</a>}</div>)}</div>
    </Section>
  </>);
}
