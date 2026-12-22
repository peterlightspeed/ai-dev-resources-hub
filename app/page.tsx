import { Card } from "@/components/Card";
import { Explorer } from "@/components/Explorer";
import { Newsletter } from "@/components/Newsletter";
import { programs, site } from "@/lib/site";
export default function Home() {
  const recent = [...programs].sort((a,b) => b.addedAt.localeCompare(a.addedAt)).slice(0,3);
  const ld = { "@context":"https://schema.org", "@type":"ItemList", itemListElement: programs.map((p,i) => ({ "@type":"ListItem", position:i+1, name:p.title, url:p.officialLink })) };
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g,"\\u003c") }} />
    <div className="hero"><section className="py-28 text-center">
      <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">Discover official AI programs for developers</h1>
      <p className="mx-auto my-6 max-w-xl text-lg text-slate-300">{site.description}</p>
      <div className="flex justify-center gap-3"><a className="btn" href="#programs">Explore Programs</a><a className="field" href="#about">About Peter</a></div>
      <p className="mt-6 text-sm text-slate-400">{programs.length} programs listed</p>
    </section></div>
    <section id="recent"><h2>Recently added</h2><div className="grid-cards">{recent.map(p => <Card key={p.title} p={p} />)}</div></section>
    <section id="programs"><h2>All programs</h2><Explorer items={programs} /></section>
    <section id="about"><div className="card flex flex-wrap items-center gap-6 p-8">
      <div aria-hidden className="grid size-24 place-items-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-2xl font-bold">PL</div>
      <div className="flex-1 basis-64"><h2 className="!mb-1">Peter Lightspeed</h2><p>Backend &amp; AI Developer</p>
        <p className="my-3 text-slate-300">I collect developer programs worth knowing about and link you straight to the source.</p>
        <div className="flex flex-wrap gap-4 underline">{Object.entries(site.socials).map(([n,u]) => <a key={n} href={u}>{n}</a>)}</div></div>
    </div></section>
    <section><h2>Get new programs by email</h2><Newsletter /></section>
  </>);
}
