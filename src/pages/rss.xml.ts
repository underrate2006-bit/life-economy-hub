import { posts } from "../data/posts";
import { culinaryFeature as c } from "../data/culinary-feature";
import { quietFeature as f } from "../data/quiet-feature";

// 네이버 서치어드바이저 RSS 제출용. 글 날짜는 각 글 페이지의 date와 동일하게 유지한다.
const PUB_DATE = "Fri, 18 Dec 2026 00:00:00 +0900";
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET({ site }: { site?: URL }) {
  const origin = site ? site.origin : "https://life-economy-hub.underrate.workers.dev";
  const items = [{href:c.href,title:c.title,desc:c.description,cat:"문화 · 예능"},{href:f.href,title:f.title,desc:f.description,cat:"트렌드 · 인터넷 문화"},...posts]
    .map(
      (p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${origin}${p.href}</link>
      <guid isPermaLink="true">${origin}${p.href}</guid>
      <description>${esc(p.desc)}</description>
      <category>${esc(p.cat)}</category>
      <pubDate>${PUB_DATE}</pubDate>
    </item>`
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>picklog</title>
    <link>${origin}/</link>
    <description>음식·문화·공간·스타일을 원본과 함께 읽는 트렌드 큐레이션</description>
    <language>ko-KR</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
