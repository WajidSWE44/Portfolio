import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
const title = "Wajid Rao | Software Engineer and AI Engineer";
const description = "Portfolio of Rao Wajid Ali: full-stack development, AI integration and machine learning.";
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title, description, openGraph: { title, description, type: "website" },
};
// Runs before paint so the saved or system theme never flashes.
const theme = `var t;try{t=localStorage.getItem("theme")}catch(e){}document.documentElement.dataset.theme=t||(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark")`;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={GeistSans.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: theme }} /></head><body>
    <Navbar /><main>{children}</main><Footer /></body></html>);
}
