"use client";
import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import type { Program } from "@/lib/site";
import { Card } from "./Card";
export function Explorer({ items }: { items: Program[] }) {
  const [q, setQ] = useState(""); const [cat, setCat] = useState("All"); const [sort, setSort] = useState("featured");
  const list = items
    .filter(p => (cat === "All" || p.category === cat) && `${p.title} ${p.provider} ${p.description} ${p.tags.join(" ")}`.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => sort === "newest" ? b.addedAt.localeCompare(a.addedAt) : sort === "popular" ? b.popularity - a.popularity : Number(b.featured) - Number(a.featured));
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-wrap gap-3">
        <input aria-label="Search programs" placeholder="Search programs" value={q} onChange={e => setQ(e.target.value)} className="field flex-1" />
        <select aria-label="Sort" value={sort} onChange={e => setSort(e.target.value)} className="field">
          <option value="featured">Featured</option><option value="newest">Newest</option><option value="popular">Most popular</option>
        </select>
      </div>
      <div className="my-4 flex flex-wrap gap-2">
        {["All", ...new Set(items.map(p => p.category))].map(c => <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)} className="rounded-full border border-white/15 px-3 py-1 text-sm aria-pressed:bg-white aria-pressed:text-black">{c}</button>)}
      </div>
      {list.length ? <div className="grid-cards">{list.map(p => <motion.div layout key={p.title} whileHover={{ y: -4 }}><Card p={p} /></motion.div>)}</div>
        : <div className="card p-10 text-center">No programs match. <button className="underline" onClick={() => { setQ(""); setCat("All"); }}>Clear filters</button></div>}
    </MotionConfig>
  );
}
