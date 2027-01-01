import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import Cover from "@/components/Cover";
import { Section } from "@/components/ui";
import { projects } from "@/data/projects";
import { profile as me } from "@/data/profile";
import "@fontsource-variable/inter";
import "@fontsource-variable/inter-tight";
import styles from "./page.module.css";
const ext = { target: "_blank", rel: "noopener noreferrer" };
export default function Home() {
  return (<>
    <section id="home" className={styles.hero}>
      <div className={`wrap ${styles.heroInner}`}>
        <div className={styles.copy}>
          <p className={styles.location}><MapPin size={16} aria-hidden="true" />From Hyderabad, Pakistan</p>
          <h1 className={styles.name}>{me.fullName}</h1>
          <p className={styles.headline}>Software Engineer building practical web and AI solutions.</p>
          <p className={styles.intro}>I build modern full-stack applications and intelligent software, pairing thoughtful interfaces with reliable back-end systems to solve real-world problems.</p>
          <div className={styles.actions}>
            <Link href="/projects" className={`btn primary ${styles.cta}`}>View My Work<ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link href="/contact" className={`btn ${styles.cta}`}>Contact Me</Link>
          </div>
          <div className={styles.socials}><a href={me.github} {...ext}>GitHub</a><a href={me.linkedin} {...ext}>LinkedIn</a><a href={`mailto:${me.email}`}>Email</a></div>
        </div>
        <div className={styles.portraitWrap}>
          <div className={styles.portraitFrame}>
            <Image src={me.photo} alt={me.fullName} width={1200} height={1600} priority sizes="(min-width:640px) 24rem, 90vw" className={styles.portrait} />
          </div>
        </div>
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
