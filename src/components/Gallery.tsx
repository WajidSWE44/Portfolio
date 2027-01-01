"use client";
import { useRef, useState } from "react";
import Image from "next/image";
export default function Gallery({ images, title }: { images: string[]; title: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [src, setSrc] = useState("");
  return (<>
    <div className="grid gap-4 sm:grid-cols-2">{images.map((s, i) => <button key={s} onClick={() => { setSrc(s); ref.current?.showModal(); }} className="relative aspect-video" aria-label={`Enlarge screenshot ${i + 1}`}><Image src={s} alt={`${title} screenshot ${i + 1}`} fill sizes="(min-width:640px) 50vw, 100vw" className="rounded-xl object-cover" /></button>)}</div>
    <dialog ref={ref} className="m-auto w-[92vw] max-w-5xl bg-card p-3 text-ink backdrop:bg-black/80">
      <form method="dialog"><button className="btn mb-3">Close</button></form>
      {src && <Image src={src} alt={`${title} preview`} width={1600} height={900} className="h-auto max-h-[75vh] w-full object-contain" />}
    </dialog></>);
}
