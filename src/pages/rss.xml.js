import rss, { pagesGlobToRssItems } from '@astrojs/rss';
export async function GET(context) {
  return rss({
    title: 'EnforceInChina Insights',
    description: 'Updates and practical notes on recognition and enforcement of foreign judgments and arbitral awards in China.',
    site: context.site,
    items: await pagesGlobToRssItems(
      import.meta.glob('./blog/*.{md,mdx}'),
    ),
  });
}
