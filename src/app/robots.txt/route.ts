import { siteConfig } from '@/config/site';

const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING !== 'false';

const aiCrawlers = [
  "Googlebot",
  "Googlebot-Image",
  "Googlebot-Video",
  "Google-Extended",
  "Bingbot",
  "Applebot",
  "Applebot-Extended",
  "DuckDuckBot",
  "DuckAssistBot",
  "YandexBot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "Amazonbot",
  "MistralAI-User",
  "cohere-ai",
  "YouBot",
  "CCBot",
  "DiffBot",
  "Bytespider",
  "facebookexternalhit",
  "WhatsApp",
  "LinkedInBot",
  "Twitterbot",
];

const creditComment =
  '# Powered by Automize Media Labs - https://www.automizemedialabs.com/';

export function GET() {
  if (!allowIndexing) {
    return new Response(`${creditComment}\nUser-agent: *\nDisallow: /\n`, {
      headers: { 'Content-Type': 'text/plain' },
    });
  }
  const lines = [
    creditComment,
    '# Machine-readable site summaries for AI assistants:',
    `# ${siteConfig.url}/llms.txt`,
    `# ${siteConfig.url}/llms-full.txt`,
    '',
    ...aiCrawlers.flatMap((ua) => [`User-agent: ${ua}`, 'Allow: /', 'Disallow: /api/', 'Disallow: /*?_rsc=', '']),
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/', 'Disallow: /*?_rsc=',
    '',
    `Sitemap: ${siteConfig.url}/sitemap.xml`,
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain' },
  });
}
