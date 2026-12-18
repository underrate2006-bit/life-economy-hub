export function trendDelayed(collected, failed, now = Date.now()) {
  const collectedMs = Date.parse(collected);
  return failed || !Number.isFinite(collectedMs) || now - collectedMs > 36 * 3600e3;
}

export function renderTrendFreshness() {
  for (const el of document.querySelectorAll("[data-trend-status]")) {
    const delayed = trendDelayed(el.dataset.collected, el.dataset.failed === "true");
    if (el.dataset.trendStatus === "badge") {
      el.textContent = delayed ? "갱신 지연" : "수집 스냅샷";
      el.classList.toggle("stale", delayed);
    } else {
      el.hidden = !delayed;
    }
  }
}

if (typeof document !== "undefined") {
  renderTrendFreshness();
  window.addEventListener("pageshow", renderTrendFreshness);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) renderTrendFreshness();
  });
}
