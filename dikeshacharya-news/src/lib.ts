export const site = {
  name: "Dikesh Acharya",
  shortName: "DA",
  description: "A clear view of what’s happening now — across technology, business, culture and the world.",
  url: "https://dikeshacharya.com.np"
};

export const categories = [
  { name: "Technology", slug: "technology", description: "AI, gadgets, apps and the ideas shaping tomorrow." },
  { name: "Business", slug: "business", description: "Companies, markets, work and the global economy." },
  { name: "Trending", slug: "trending", description: "The stories and conversations capturing attention." },
  { name: "Culture", slug: "culture", description: "Entertainment, people, media and modern life." },
  { name: "Nepal", slug: "nepal", description: "News, opportunities and perspectives from Nepal." },
  { name: "Lifestyle", slug: "lifestyle", description: "Travel, learning, wellbeing and everyday ideas." }
];

export function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(date);
}

export function readingMinutes(text: string) {
  return `${Math.max(1, Math.ceil(text.trim().split(/\\s+/).length / 220))} min read`;
}