import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

export async function GET(context) {
  const posts = (await getCollection("posts")).sort(
    (a, b) =>
      new Date(b.data.pubDate).getTime() - new Date(a.data.pubDate).getTime()
  );

  return rss({
    title: "EnforceInChina Insights",
    description:
      "Updates and practical notes on recognition and enforcement of foreign judgments and arbitral awards, and cross-border commercial disputes in China.",
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/insights/${post.id}/`,
    })),
  });
}
