import rss from "./trend-chart/current.json";
import status from "./trend-chart/status.json";
import report from "./trend-chart/web-2026-12-18.json";

export const live = rss;
export const webArchive = report;
export const collectorStatus = status;
export const sourceHelp = "https://support.google.com/trends/answer/3076011?hl=ko";
export function when(value: string) {
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone:"Asia/Seoul", month:"2-digit", day:"2-digit", hour:"2-digit", minute:"2-digit", hourCycle:"h23",
  }).format(new Date(value));
}
export function volumeLabel(value: string | null) {
  if (!value) return "미표시";
  const m = value.match(/^(\d+)\+$/);
  return m ? `${Number(m[1]).toLocaleString("ko-KR")}+` : value;
}
export function searchDetail(term: string) {
  const url = new URL("https://trends.google.com/trends/explore");
  url.searchParams.set("geo", "KR");
  url.searchParams.set("q", term);
  return url.toString();
}
export const stale = !collectorStatus.ok || (Date.now() - Date.parse(live.collectedAt)) > 36 * 3600e3;
