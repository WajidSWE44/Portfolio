import Image from "next/image";
export default function Cover({ src, title }: { src: string; title: string }) {
  return (<div className="relative aspect-video overflow-hidden rounded-xl border border-line bg-bg">
    {src ? <Image src={src} alt={`${title} screenshot`} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" /> :
    <div className="grid h-full place-items-center bg-[radial-gradient(var(--color-line)_1px,transparent_1px)] bg-[size:18px_18px] p-4 text-center"><div><p className="font-head text-2xl text-violet">{title}</p><p className="text-sm text-mute">Screenshot coming soon</p></div></div>}
  </div>);
}
