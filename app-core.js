(function initPVPlatformCore(globalScope, factory) {
  const api = factory();

  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }

  globalScope.PVPlatformCore = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function createPVPlatformCore() {
  const horizonMeta = {
    "15": { short: "15 分钟", long: "15 分钟滚动窗口" },
    "60": { short: "60 分钟", long: "60 分钟前瞻窗口" },
    "180": { short: "180 分钟", long: "180 分钟中期窗口" },
  };

  const sceneTheme = {
    clear: {
      accent: "#78c9ff",
      glow: "rgba(255, 191, 91, 0.34)",
      wash: "rgba(120, 201, 255, 0.24)",
    },
    cloudy: {
      accent: "#9cc8ff",
      glow: "rgba(120, 163, 255, 0.28)",
      wash: "rgba(184, 213, 255, 0.22)",
    },
    front: {
      accent: "#ffb46b",
      glow: "rgba(255, 126, 86, 0.3)",
      wash: "rgba(255, 180, 107, 0.2)",
    },
  };

  function average(values = []) {
    if (!values.length) return 0;
    return values.reduce((sum, value) => sum + value, 0) / values.length;
  }

  function maxValue(values = []) {
    return values.reduce((result, value) => Math.max(result, value), 0);
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function normalizeSelection(scenarios = {}, selection = {}, defaultHorizon = "15") {
    const sceneKeys = Object.keys(scenarios);
    if (!sceneKeys.length) {
      return {
        scenario: selection.scenario || "",
        horizon: selection.horizon || defaultHorizon,
      };
    }

    const scenario = scenarios[selection.scenario] ? selection.scenario : sceneKeys[0];
    const horizons = scenarios[scenario]?.horizons || {};
    const horizonKeys = Object.keys(horizons);
    const fallbackHorizon = horizons[defaultHorizon] ? defaultHorizon : horizonKeys[0] || defaultHorizon;
    const horizon = horizons[selection.horizon] ? selection.horizon : fallbackHorizon;

    return { scenario, horizon };
  }

  function buildStatefulHref(href, selection) {
    if (!href) return href;

    const hashIndex = href.indexOf("#");
    const hash = hashIndex >= 0 ? href.slice(hashIndex) : "";
    const beforeHash = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
    const cleanBase = beforeHash.split("?")[0];

    if (!cleanBase) return href;

    return `${cleanBase}?scene=${encodeURIComponent(selection.scenario)}&h=${encodeURIComponent(selection.horizon)}${hash}`;
  }

  function buildStageSnapshot(demoSource = {}, selection = {}) {
    const scenarios = demoSource.scenarios || {};
    const normalized = normalizeSelection(scenarios, selection);
    const scenario = scenarios[normalized.scenario] || {};
    const horizon = scenario.horizons?.[normalized.horizon] || {};
    const bands = scenario.bands?.[normalized.horizon] || [];

    return {
      selection: normalized,
      scenarioKey: normalized.scenario,
      horizonKey: normalized.horizon,
      scenario,
      horizon,
      bands,
      avgConfidence: Math.round(average(horizon.confidence || []) * 100),
    };
  }

  function buildLinePath(values, width, height, padding, ceiling) {
    if (!values.length) return "";

    const innerWidth = width - padding.left - padding.right;
    const innerHeight = height - padding.top - padding.bottom;
    const step = values.length > 1 ? innerWidth / (values.length - 1) : 0;

    return values
      .map((value, index) => {
        const x = padding.left + step * index;
        const y = padding.top + innerHeight - (value / ceiling) * innerHeight;
        return `${index === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`;
      })
      .join(" ");
  }

  return {
    average,
    buildLinePath,
    buildStageSnapshot,
    buildStatefulHref,
    escapeHtml,
    horizonMeta,
    maxValue,
    normalizeSelection,
    sceneTheme,
  };
});
