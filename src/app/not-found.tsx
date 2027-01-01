import Link from "next/link";
export default function NotFound() {
  return <div className="wrap py-32"><h1 className="text-5xl">Page not found</h1><Link href="/" className="btn primary mt-8">Back to home</Link></div>;
}
