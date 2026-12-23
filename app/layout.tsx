import Link from "next/link";
import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";
const font = Manrope({ subsets: ["latin"] });
export const metadata: Metadata = { metadataBase: new URL(site.url), title: site.name, description: site.description, alternates: { canonical: "/" },
  openGraph: { title: site.name, description: site.description, url: "/", type: "website" }, twitter: { card: "summary_large_image" } };
const nav = [["Home","#top"],["Programs","#programs"],["Resources","#recent"],["About","#about"]];
export default function Layout({ children }: { children: React.ReactNode }) {
  const links = <>{nav.map(([n,h]) => <a key={n} href={`/${h}`}>{n}</a>)}<a href={site.socials.GitHub}>GitHub</a><a href={site.socials.LinkedIn}>LinkedIn</a></>;
  return (
    <html lang="en"><body className={font.className} id="top">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-black/60 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 p-4 text-sm">
          <Link href="/" className="mr-auto font-bold">AI Dev Hub</Link>{links}<Link className="btn" href="/#programs">Explore Programs</Link>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="border-t border-white/10 text-sm text-slate-400"><section className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-4">{links}</div>
        <p id="disclaimer">Disclaimer: listings link to programs run by their respective companies. This independent site is not affiliated with or endorsed by them. Eligibility varies and acceptance is not guaranteed. Always review the official requirements before applying.</p>
        <p id="privacy">Privacy: if you subscribe, your name and email are sent to our email list provider to send you updates. Ask us to delete them at any time.</p>
        <p>© {new Date().getFullYear()} Peter Lightspeed</p>
      </section></footer>
    </body></html>
  );
}
