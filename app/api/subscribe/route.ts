export async function POST(req: Request) {
  const { name, email } = await req.json().catch(() => ({}));
  if (typeof name !== "string" || !name.trim() || typeof email !== "string" || !/^\S+@\S+\.\S+$/.test(email)) return new Response(null, { status: 400 });
  const hook = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!hook) return new Response(null, { status: 503 });
  const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email }) });
  return new Response(null, { status: r.ok ? 200 : 502 });
}
