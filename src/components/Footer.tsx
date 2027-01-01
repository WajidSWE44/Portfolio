import Link from "next/link";
import { profile } from "@/data/profile";
export default function Footer() {
  return (<footer className="border-t border-line py-12"><div className="wrap space-y-4">
    <p className="font-head text-3xl font-bold">Rao Wajid Ali</p>
    <p className="text-mute">Building software. Solving problems. Exploring possibilities.</p>
    <div className="flex flex-wrap gap-5">{["home","about","experience","projects","services","skills","contact"].map((l) => <Link key={l} href={l === "home" ? "/" : `/${l}`} className="capitalize hover:text-lime">{l}</Link>)}
      <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-violet">GitHub</a>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-violet">LinkedIn</a></div>
    <p className="text-sm text-mute">© {new Date().getFullYear()} Rao Wajid Ali. All rights reserved.</p>
  </div></footer>);
}
