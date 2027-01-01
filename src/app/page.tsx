import Image from "next/image";
import Link from "next/link";
import Cover from "@/components/Cover";
import { Section } from "@/components/ui";
import { projects } from "@/data/projects";
import { profile as me } from "@/data/profile";
const ext = { target: "_blank", rel: "noopener noreferrer" };
export default function Home() {
  return (<>
    <section id="home" className="wrap grid items-center gap-12 py-16 lg:grid-cols-[1.3fr_1fr] lg:py-24">
      <div className="space-y-6">
        <p className="text-lg text-violet">{me.name}<br />{me.title}</p>
        <h1 className="text-5xl font-bold leading-[.98] md:text-7xl">Building Digital Experiences That Matter.</h1>
        <p className="max-w-xl text-lg text-mute">I build modern web applications, intelligent software solutions, and digital products that solve real-world problems.</p>
        <div className="flex flex-wrap gap-3"><Link href="/projects" className="btn primary">Explore my work</Link><Link href="/contact" className="btn">Let’s work together</Link><a href={me.cv} download className="btn">Download CV</a></div>
        <div className="flex gap-5 text-mute"><a href={me.github} {...ext}>GitHub</a><a href={me.linkedin} {...ext}>LinkedIn</a><a href={`mailto:${me.email}`}>Email</a></div>
        <p className="text-mute">From Nawabshah</p>
      </div>
      <div className="relative mx-auto w-full max-w-sm p-5">
        <div aria-hidden className="orbit absolute inset-0 rounded-[38%] border-2 border-dashed border-violet/60" />
        <div aria-hidden className="absolute inset-8 -rotate-6 rounded-t-full bg-[#c4f56a]" />
        <Image src={me.photo} alt={me.fullName} width={1200} height={1600} priority sizes="(min-width:640px) 24rem, 90vw" className="relative aspect-[4/5] rounded-b-3xl rounded-t-full object-cover object-top" />
      </div>
    </section>
    <ul className="wrap grid gap-px overflow-hidden border-y border-line bg-line !px-0 sm:grid-cols-3">{[["Client software","Retail management and restaurant dashboard work"],["AI and machine learning","CNN, LSTM and AI API integration"],["End to end","Interfaces, APIs and databases"]].map(([h, t]) => <li key={h} className="bg-bg p-6"><p className="font-head text-xl text-lime">{h}</p><p className="text-mute">{t}</p></li>)}</ul>
    <Section id="work" title="Selected work" intro="Software I have worked on, from client systems to AI analysis.">
      <div className="grid gap-5 md:grid-cols-3">{projects.slice(0, 3).map((p) => <Link key={p.id} href={`/projects/${p.slug}`} className="card space-y-3 hover:border-lime"><Cover src={p.cover} title={p.title} /><p className="text-sm text-lime">{p.category}</p><h3 className="text-xl">{p.title}</h3></Link>)}</div>
      <Link href="/projects" className="btn mt-8">All projects</Link>
    </Section>
    <Section id="cta" title="Have something worth building?" intro="Tell me about the role or project."><Link href="/contact" className="btn primary">Contact me</Link></Section>
  </>);
}
