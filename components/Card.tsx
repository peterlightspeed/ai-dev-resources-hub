import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { date, type Program } from "@/lib/site";
export function Card({ p }: { p: Program }) {
  return (
    <article className="card flex h-full flex-col gap-3 p-6">
      <div className="flex items-center gap-3">
        {p.logo ? <Image src={p.logo} alt="" width={40} height={40} /> : <span aria-hidden className="grid size-10 place-items-center rounded-lg bg-white/10 font-bold">{p.provider[0]}</span>}
        <span className="text-sm text-slate-300">{p.provider}</span>
        <span className="ml-auto rounded-full border border-blue-400/40 px-2 py-0.5 text-xs text-blue-200">{p.status}</span>
      </div>
      <h3 className="text-lg font-semibold">{p.title}</h3>
      <p className="text-slate-300">{p.description}</p>
      <p className="text-sm text-slate-400">Eligibility: {p.eligibility}</p>
      <p className="mt-auto text-xs text-slate-400">{p.category}. Last updated <time dateTime={p.updatedAt}>{date(p.updatedAt)}</time></p>
      <a className="btn" href={p.officialLink} target="_blank" rel="noopener noreferrer">View official page <ArrowUpRight size={16} /></a>
    </article>
  );
}
