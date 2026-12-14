import { getCollection } from "astro:content";
import type { Lang } from "./i18n";

/** Case studies for one language, in home-page order */
export async function getWorks(lang: Lang) {
  const all = await getCollection("works", (w) => w.id.startsWith(`${lang}/`));
  return all.sort((a, b) => a.data.order - b.data.order);
}
