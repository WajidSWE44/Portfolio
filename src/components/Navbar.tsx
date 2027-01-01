"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Download, Sun, Moon } from "lucide-react";
import { profile } from "@/data/profile";
const links = ["home","about","experience","projects","services","skills","contact"];
const to = (l: string) => (l === "home" ? "/" : `/${l}`);
const on = (path: string, l: string) => (l === "home" ? path === "/" : path.startsWith(`/${l}`));
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <nav className="wrap flex h-16 items-center justify-between">
        <Link href="/" className="font-head text-xl font-bold">Wajid Rao</Link>
        <button data-toggle-theme className="ml-auto p-2 lg:order-last lg:ml-3" aria-label="Switch light or dark theme" onClick={() => {
          const t = document.documentElement.dataset.theme === "light" ? "dark" : "light";
          document.documentElement.dataset.theme = t;
          try { localStorage.setItem("theme", t); } catch {}
        }}><Sun className="i-sun" size={20} /><Moon className="i-moon" size={20} /></button>
        <button className="p-2 lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <div className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-16 flex-col gap-4 border-b border-line bg-bg p-5 lg:static lg:flex lg:flex-row lg:items-center lg:border-0 lg:p-0`}>
          {links.map((l) => <Link key={l} href={to(l)} onClick={() => setOpen(false)} aria-current={on(path, l) ? "page" : undefined} className={`capitalize hover:text-lime ${on(path, l) ? "text-lime" : "text-mute"}`}>{l}</Link>)}
          <a href={profile.cv} download className="btn primary !py-2"><Download size={16} />Download CV</a>
        </div>
      </nav>
    </header>
  );
}
