import data from "@/data/programs.json";
export type Program = { title:string; provider:string; description:string; eligibility:string; officialLink:string; logo:string; featured:boolean; category:string; tags:string[]; status:string; popularity:number; addedAt:string; updatedAt:string };
export const programs: Program[] = data;
export const site = {
  name: "AI Developer Resources Hub",
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000",
  description: "Official AI subscriptions, cloud credits, startup programs and developer benefits in one place.",
  // Replace with your real profile URLs
  socials: { LinkedIn: "https://linkedin.com/", GitHub: "https://github.com/", Portfolio: "https://example.com/", YouTube: "https://youtube.com/" },
};
export const date = (d: string) => new Date(d).toLocaleDateString("en-GB", { day:"numeric", month:"short", year:"numeric", timeZone:"UTC" });
