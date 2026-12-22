# AI Developer Resources Hub
Run: `npm install && npm run dev`. Deploy: push to GitHub and import in Vercel.

- Programs: edit `data/programs.json`. Change `updatedAt` when you recheck a listing. Logos go in `public/` (set `logo` to "/name.png").
- `popularity` is your own ranking, not measured traffic.
- Social links: `lib/site.ts`.
- Newsletter: set `NEWSLETTER_WEBHOOK_URL` in Vercel (receives JSON `{name,email}`). Without it, signup shows an error.
