import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import Cover from "@/components/Cover";
import Gallery from "@/components/Gallery";
import { Tags } from "@/components/ui";
type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => { const { slug } = await params; return projects.find((p) => p.slug === slug); };
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: Props) { const p = await find(params); return p ? { title: `${p.title} | Wajid Rao`, description: p.description } : {}; }
export default async function Page({ params }: Props) {
  const p = await find(params);
  if (!p) notFound();
  const blocks = [["Overview", p.description], ["Problem", p.problem], ["Solution", p.solution], ["My contribution", p.contribution], ["Challenges and learning", p.challenges]];
  return (<article className="wrap max-w-4xl space-y-10 py-16">
    <Link href="/projects" className="text-lime">Back to projects</Link>
    <header><h1 className="text-4xl md:text-6xl">{p.title}</h1><p className="mt-3 text-mute">{p.category}. {p.status}.</p></header>
    <Cover src={p.cover} title={p.title} />
    <Tags items={p.technologies} />
    {blocks.map(([h, t]) => t && <section key={h}><h2 className="text-2xl">{h}</h2><p className="mt-2 text-mute">{t}</p></section>)}
    <section><h2 className="text-2xl">{p.id === "2" ? "Feature scope" : "Key features"}</h2><ul className="mt-2 list-disc pl-5">{p.features.map((f) => <li key={f}>{f}</li>)}</ul></section>
    <section><h2 className="mb-4 text-2xl">Screenshots</h2>{p.screenshots.length ? <Gallery images={p.screenshots} title={p.title} /> : <Cover src="" title={p.title} />}</section>
    <div className="flex gap-3">{p.github && <a className="btn" href={p.github} target="_blank" rel="noopener noreferrer">GitHub</a>}{p.demo && <a className="btn" href={p.demo} target="_blank" rel="noopener noreferrer">Live demo</a>}</div>
  </article>);
}
