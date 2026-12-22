"use client";
export default function Error({reset}:{reset:()=>void}){return <section><h2>This page failed to load</h2><button className="btn" onClick={reset}>Try again</button></section>}
