import { posts } from "../data/posts";
import { stories } from "../data/discovery";

// 네이버 서치어드바이저 RSS 제출용. 글 날짜는 각 글 페이지의 date와 동일하게 유지한다.
const PUB_DATE = "Fri, 18 Dec 2026 00:00:00 +0900";
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET({ site }: { site?: URL }) {
  const origin = site ? site.origin : "https://life-economy-hub.underrate.workers.dev";
  const items = [...stories.map(s=>({href:s.href,title:s.title,desc:s.metaDescription,cat:s.category,date:s.date})), ...posts]
    .map(
      (p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${origin}${p.href}</link>
      <guid isPermaLink="true">${origin}${p.href}</guid>
      <description>${esc(p.desc)}</description>
      <category>${esc(p.cat)}</category>
      <pubDate>${'date' in p && typeof p.date === 'string' ? new Date(`${p.date}T00:00:00+09:00`).toUTCString() : PUB_DATE}</pubDate>
    </item>`
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>PICKLOG</title>
    <link>${origin}/</link>
    <description>영상에서 본 음식과 물건, 가볼 곳을 소개하는 픽로그 기사</description>
    <language>ko-KR</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
