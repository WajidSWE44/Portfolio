"use client";
import { useState } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";
import Cover from "./Cover";
import { Section, Tags } from "./ui";
export default function Projects() {
  const [cat, setCat] = useState("All");
  const all = projects.filter((p) => p.featured);
  return (<Section id="projects" title="Projects That Showcase My Work" intro="Explore selected software projects, practical applications, and engineering solutions I've worked on.">
    <div className="mb-8 flex flex-wrap gap-2">{["All", ...new Set(all.map((p) => p.category))].map((c) => <button key={c} aria-pressed={c === cat} onClick={() => setCat(c)} className={`btn !py-2 text-sm ${c === cat ? "primary" : ""}`}>{c}</button>)}</div>
    <div className="grid gap-6 md:grid-cols-2">{all.filter((p) => cat === "All" || p.category === cat).map((p) => (
      <article key={p.id} className="card space-y-4 hover:border-violet">
        <Cover src={p.cover} title={p.title} />
        <p className="text-sm text-lime">{p.category}</p><h3 className="text-2xl">{p.title}</h3><p className="text-mute">{p.description}</p>
        <ul className="list-disc pl-5 text-sm">{p.features.slice(0, 3).map((f) => <li key={f}>{p.id === "2" ? `In scope: ${f}` : f}</li>)}</ul>
        <Tags items={p.technologies} />
        <div className="flex flex-wrap gap-3"><Link href={`/projects/${p.slug}`} className="btn primary">View details</Link>
          {p.github && <a className="btn" href={p.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
          {p.demo && <a className="btn" href={p.demo} target="_blank" rel="noopener noreferrer">Live demo</a>}</div>
      </article>))}</div>
  </Section>);
}
