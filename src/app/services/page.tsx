import Link from "next/link";
import { Section, Tags } from "@/components/ui";
import { services } from "@/data/services";

export const metadata = { title: "Services | Wajid Rao", description: "Web, backend, business software and AI services." };
export default function Services() {
  return (<>
    <Section id="services" title="What I Can Build For You" intro="I help businesses and individuals turn their ideas into functional, modern, and scalable digital solutions.">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{services.map(({ icon: Icon, ...s }, i) => (
        <article key={s.title} className={`card flex flex-col gap-4 transition hover:-translate-y-1 ${i % 2 ? "hover:border-violet" : "hover:border-lime"}`}>
          <Icon className={i % 2 ? "text-violet" : "text-lime"} size={32} /><h3 className="text-xl">{s.title}</h3><p className="text-mute">{s.text}</p>
          <ul className="list-disc pl-5 text-sm">{s.items.map((x) => <li key={x}>{x}</li>)}</ul><Tags items={s.tags} />
          <Link href="/contact" className="btn mt-auto justify-center">Discuss your project</Link></article>))}</div>
    </Section>
  </>);
}
