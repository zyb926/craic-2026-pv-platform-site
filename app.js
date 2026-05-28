const core = window.PVPlatformCore || {};
const data = window.PVPlatformData || {};

const project = data.project || {};
const sources = data.sources || {};
const research = sources.research || data.evidence || {};
const demo = sources.demo || data.demo || {};
const visual = sources.visual || {};
const homeVisual = visual.home || data.overview || {};
const analyticsVisual = visual.analytics || {};
const architectureVisual = visual.architecture || data.architecture || {};
const dispatchVisual = visual.dispatch || data.dispatch || {};
const reportFigures = research.reportFigures || {};
const scenarios = demo.scenarios || {};

const horizonMeta = core.horizonMeta || {
  "15": { short: "15 分钟", long: "15 分钟滚动窗口" },
  "60": { short: "60 分钟", long: "60 分钟前瞻窗口" },
  "180": { short: "180 分钟", long: "180 分钟中期窗口" },
};

const sceneTheme = core.sceneTheme || {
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

const average = core.average || ((values = []) => (values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0));
const maxValue = core.maxValue || ((values = []) => values.reduce((result, value) => Math.max(result, value), 0));
const escapeHtml =
  core.escapeHtml ||
  ((value) =>
    String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;"));
const normalizeSelection = core.normalizeSelection || ((scenarioPack, selection) => selection);
const buildStatefulHref = core.buildStatefulHref || ((href) => href);
const buildStageSnapshot =
  core.buildStageSnapshot ||
  ((demoSource, selection) => ({
    selection,
    scenarioKey: selection.scenario,
    horizonKey: selection.horizon,
    scenario: demoSource.scenarios?.[selection.scenario],
    horizon: demoSource.scenarios?.[selection.scenario]?.horizons?.[selection.horizon],
    bands: demoSource.scenarios?.[selection.scenario]?.bands?.[selection.horizon] || [],
    avgConfidence: 0,
  }));
const buildLinePath = core.buildLinePath || (() => "");

const storage = {
  get(key, fallback) {
    try {
      return window.localStorage.getItem(key) ?? fallback;
    } catch (error) {
      return fallback;
    }
  },
  set(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      // file:// 环境下 localStorage 可能不可用，静默降级即可。
    }
  },
};

const initialQuery = new URLSearchParams(window.location.search);
const defaultSelection = demo.defaults || { scenario: "clear", horizon: "15" };
const state = normalizeSelection(scenarios, {
  scenario: initialQuery.get("scene") || storage.get("pv-defense-scene", defaultSelection.scenario),
  horizon: initialQuery.get("h") || storage.get("pv-defense-horizon", defaultSelection.horizon),
});

function getStageSnapshot() {
  return buildStageSnapshot(demo, state);
}

function byId(id) {
  return document.getElementById(id);
}

function safeText(target, value) {
  if (target) target.textContent = value ?? "";
}

function safeHtml(target, value) {
  if (target) target.innerHTML = value ?? "";
}

function updateUrl() {
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("scene", state.scenario);
    url.searchParams.set("h", state.horizon);
    window.history.replaceState({}, "", url);
  } catch (error) {
    // 某些 file:// 环境不支持 replaceState，忽略即可。
  }
}

function updateStatefulLinks() {
  document.querySelectorAll("[data-stateful-link]").forEach((link) => {
    const current = link.dataset.baseHref || link.getAttribute("href") || "";
    if (!link.dataset.baseHref) {
      link.dataset.baseHref = current;
    }

    link.setAttribute(
      "href",
      buildStatefulHref(link.dataset.baseHref, {
        scenario: state.scenario,
        horizon: state.horizon,
      })
    );
  });
}

function persistState() {
  storage.set("pv-defense-scene", state.scenario);
  storage.set("pv-defense-horizon", state.horizon);
  updateUrl();
  updateStatefulLinks();
}

function applySceneTheme() {
  const theme = sceneTheme[state.scenario] || sceneTheme.clear;
  document.body.dataset.scene = state.scenario;
  document.documentElement.style.setProperty("--scene-accent", theme.accent);
  document.documentElement.style.setProperty("--scene-glow", theme.glow);
  document.documentElement.style.setProperty("--scene-wash", theme.wash);
}

function markCurrentPage() {
  const page = document.body.dataset.page;
  document.querySelectorAll("[data-page-link]").forEach((link) => {
    link.classList.toggle("is-current", link.dataset.pageLink === page);
  });
}

function fillProjectFields() {
  document.querySelectorAll("[data-project-field]").forEach((node) => {
    const field = node.dataset.projectField;
    safeText(node, project[field]);
  });
}

function renderScenarioControls() {
  const groups = document.querySelectorAll("[data-scenario-controls]");
  if (!groups.length) return;

  const controls = Object.entries(scenarios)
    .map(
      ([key, pack]) => `
        <button
          type="button"
          class="segmented-chip"
          data-scenario-option="${escapeHtml(key)}"
          aria-pressed="${key === state.scenario ? "true" : "false"}"
        >
          <span>${escapeHtml(pack.label)}</span>
          <small>${escapeHtml(pack.summary)}</small>
        </button>
      `
    )
    .join("");

  groups.forEach((group) => {
    safeHtml(group, controls);
  });
}

function renderHorizonControls() {
  const groups = document.querySelectorAll("[data-horizon-controls]");
  if (!groups.length) return;

  const controls = Object.entries(horizonMeta)
    .map(
      ([key, meta]) => `
        <button
          type="button"
          class="segmented-chip segmented-chip--compact"
          data-horizon-option="${escapeHtml(key)}"
          aria-pressed="${key === state.horizon ? "true" : "false"}"
        >
          <span>${escapeHtml(meta.short)}</span>
          <small>${escapeHtml(meta.long)}</small>
        </button>
      `
    )
    .join("");

  groups.forEach((group) => {
    safeHtml(group, controls);
  });
}

function updateActiveControls() {
  document.querySelectorAll("[data-scenario-option]").forEach((button) => {
    const active = button.dataset.scenarioOption === state.scenario;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", active ? "true" : "false");
  });

  document.querySelectorAll("[data-horizon-option]").forEach((button) => {
    const active = button.dataset.horizonOption === state.horizon;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function renderForecastChart(host, pack, options = {}) {
  if (!host || !pack) return;

  const width = options.compact ? 520 : 760;
  const height = options.compact ? 250 : 340;
  const padding = options.compact
    ? { top: 18, right: 18, bottom: 34, left: 40 }
    : { top: 24, right: 24, bottom: 38, left: 48 };

  const labels = pack.labels || [];
  const actual = pack.actual || [];
  const forecast = pack.forecast || [];
  const confidence = pack.confidence || [];
  const ceiling = Math.max(maxValue(actual), maxValue(forecast), 1) * 1.12;
  const avgConfidence = Math.round(average(confidence) * 100);

  const actualPath = buildLinePath(actual, width, height, padding, ceiling);
  const forecastPath = buildLinePath(forecast, width, height, padding, ceiling);

  const innerWidth = width - padding.left - padding.right;
  const innerHeight = height - padding.top - padding.bottom;
  const xStep = labels.length > 1 ? innerWidth / (labels.length - 1) : 0;

  const grid = Array.from({ length: 5 }, (_, index) => {
    const ratio = index / 4;
    const y = padding.top + innerHeight * ratio;
    const value = ((1 - ratio) * ceiling).toFixed(1);
    return `
      <g class="chart-grid">
        <line x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}"></line>
        <text x="${padding.left - 10}" y="${y + 4}" text-anchor="end">${value}</text>
      </g>
    `;
  }).join("");

  const axis = labels
    .map((label, index) => {
      const x = padding.left + xStep * index;
      return `
        <g class="chart-axis">
          <line x1="${x}" y1="${height - padding.bottom}" x2="${x}" y2="${height - padding.bottom + 5}"></line>
          <text x="${x}" y="${height - 10}" text-anchor="middle">${escapeHtml(label)}</text>
        </g>
      `;
    })
    .join("");

  const theme = sceneTheme[state.scenario] || sceneTheme.clear;
  const chartLabel = `${pack.title || "功率预测"} 的真实曲线与模型曲线对比`;

  host.innerHTML = `
    <div class="chart-frame ${options.compact ? "is-compact" : ""}">
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(chartLabel)}">
        <defs>
          <linearGradient id="forecastLineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="${theme.accent}"></stop>
            <stop offset="100%" stop-color="#ffd58c"></stop>
          </linearGradient>
          <linearGradient id="actualLineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#ffffff"></stop>
            <stop offset="100%" stop-color="#aecfff"></stop>
          </linearGradient>
        </defs>
        ${grid}
        ${axis}
        <path class="chart-line chart-line--actual" d="${actualPath}" stroke="url(#actualLineGradient)"></path>
        <path class="chart-line chart-line--forecast" d="${forecastPath}" stroke="url(#forecastLineGradient)"></path>
      </svg>
      <div class="chart-caption">
        <div class="chart-legend">
          <span><i class="legend-dot legend-dot--actual"></i>真实功率</span>
          <span><i class="legend-dot legend-dot--forecast"></i>模型预测</span>
        </div>
        <div class="chart-meta">
          <span>平均置信度 ${avgConfidence}%</span>
          <span>${escapeHtml(pack.title)}</span>
        </div>
      </div>
    </div>
  `;
}

function renderBandCards(host, bands, options = {}) {
  if (!host) return;
  const maxBand = Math.max(...bands.map((item) => item.value), 1);

  host.innerHTML = bands
    .map((band) => {
      const width = (band.value / maxBand) * 100;
      return `
        <article class="band-card ${options.compact ? "band-card--compact" : ""}">
          <div class="band-card__top">
            <strong>${escapeHtml(band.label)}</strong>
            <span>${Number(band.value).toFixed(1)}%</span>
          </div>
          <div class="band-meter">
            <span style="width:${width.toFixed(2)}%"></span>
          </div>
          <p>${escapeHtml(band.note)}</p>
        </article>
      `;
    })
    .join("");
}

function renderMetricCards(host, items, className = "metric-card") {
  if (!host) return;
  host.innerHTML = items
    .map(
      (item) => `
        <article class="${className}">
          <span class="metric-label">${escapeHtml(item.label)}</span>
          <strong>${escapeHtml(item.value)}</strong>
          <p>${escapeHtml(item.detail)}</p>
        </article>
      `
    )
    .join("");
}

function renderNarrativeCards(host, items, options = {}) {
  if (!host) return;

  const className = options.className || "bridge-card";
  const pointsClass = options.pointsClass || "bridge-points";

  host.innerHTML = items
    .map((item) => {
      const eyebrow = item.tag || item.label || "";
      const detail = item.detail || item.desc || "";
      const points = Array.isArray(item.points) ? item.points : [];

      return `
        <article class="${className}">
          ${eyebrow ? `<span class="card-eyebrow">${escapeHtml(eyebrow)}</span>` : ""}
          <h3>${escapeHtml(item.title || "")}</h3>
          <p>${escapeHtml(detail)}</p>
          ${
            points.length
              ? `
                <dl class="${pointsClass}">
                  ${points
                    .map(
                      (point) => `
                        <div>
                          <dt>${escapeHtml(point.label || "")}</dt>
                          <dd>${escapeHtml(point.value || "")}</dd>
                        </div>
                      `
                    )
                    .join("")}
                </dl>
              `
              : ""
          }
        </article>
      `;
    })
    .join("");
}

function renderSimpleCards(host, items, options = {}) {
  if (!host) return;
  host.innerHTML = items
    .map((item) => {
      const eyebrow = item.tag || item.label || item.index || "";
      const title = item.title || item.name;
      const detail = item.detail || item.desc || item.result || item.note || "";
      const emphasis = item.value ? escapeHtml(item.value) : item.mse ? `MSE ${escapeHtml(item.mse)}` : "";

      return `
        <article class="${options.className || "insight-card"}">
          ${eyebrow ? `<span class="card-eyebrow">${escapeHtml(eyebrow)}</span>` : ""}
          <h3>${escapeHtml(title)}</h3>
          <p>${escapeHtml(detail)}</p>
          ${emphasis ? `<strong class="card-emphasis">${emphasis}</strong>` : ""}
        </article>
      `;
    })
    .join("");
}

function renderJourneyCards(host) {
  if (!host) return;
  host.innerHTML = (homeVisual.journey || [])
    .map(
      (item) => `
        <a class="journey-card" href="${escapeHtml(item.href)}" data-stateful-link>
          <span class="card-eyebrow">${escapeHtml(item.index)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.detail)}</p>
        </a>
      `
    )
    .join("");
}

function renderDatasetCards(host) {
  if (!host) return;
  host.innerHTML = (research.datasetCards || [])
    .map(
      (item) => `
        <article class="dataset-card">
          <div class="dataset-card__head">
            <span>${escapeHtml(item.name)}</span>
            <strong>MSE ${escapeHtml(item.mse)}</strong>
          </div>
          <small>${escapeHtml(item.note)}</small>
          <p>${escapeHtml(item.result)}</p>
        </article>
      `
    )
    .join("");
}

function renderComparisonBars(host) {
  if (!host) return;
  const rows = [...(research.comparisonByHorizon?.[state.horizon] || [])];
  const max = Math.max(...rows.map((item) => item.value), 1);

  host.innerHTML = rows
    .map((item) => {
      const width = (item.value / max) * 100;
      return `
        <article class="comparison-row ${item.model === "Ours" ? "is-ours" : ""}">
          <div class="comparison-row__meta">
            <strong>${escapeHtml(item.model)}</strong>
            <span>${item.value.toFixed(4)}</span>
          </div>
          <div class="comparison-row__bar">
            <span style="width:${width.toFixed(2)}%; background:${escapeHtml(item.color)}"></span>
          </div>
        </article>
      `;
    })
    .join("");
}

function heatAlpha(value, min, max) {
  if (max === min) return 0.6;
  return 0.18 + ((value - min) / (max - min)) * 0.72;
}

function renderMatrix(host, matrix, label) {
  if (!host || !matrix) return;
  const values = matrix.rows.flatMap((row) => row.values);
  const min = Math.min(...values);
  const max = Math.max(...values);

  host.innerHTML = `
    <div class="matrix-shell" role="table" aria-label="${escapeHtml(label)}">
      <div class="matrix-row matrix-row--head" role="row">
        <span class="matrix-corner" role="columnheader">维度</span>
        ${matrix.columns.map((column) => `<span role="columnheader">${escapeHtml(column)}</span>`).join("")}
      </div>
      ${matrix.rows
        .map(
          (row) => `
            <div class="matrix-row" role="row">
              <span class="matrix-corner" role="rowheader">${escapeHtml(row.label)}</span>
              ${row.values
                .map((value) => {
                  const alpha = heatAlpha(value, min, max);
                  return `
                    <span
                      class="matrix-cell"
                      role="cell"
                      style="background: rgba(120, 201, 255, ${alpha.toFixed(3)})"
                    >
                      ${Number(value).toFixed(2)}
                    </span>
                  `;
                })
                .join("")}
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function renderAblationTable(host) {
  if (!host) return;
  host.innerHTML = `
    <table class="data-table">
      <thead>
        <tr>
          <th>模块设置</th>
          <th>D1 MSE</th>
          <th>D1 MAE</th>
          <th>D4 MSE</th>
          <th>D4 MAE</th>
        </tr>
      </thead>
      <tbody>
        ${(research.ablation || [])
          .map(
            (item) => `
              <tr>
                <th>${escapeHtml(item.name)}</th>
                ${["d1mse", "d1mae", "d4mse", "d4mae"]
                  .map((key) => {
                    const value = Number(item[key]);
                    const klass = value >= 0 ? "is-up" : "is-down";
                    const sign = value >= 0 ? "+" : "";
                    return `<td class="${klass}">${sign}${value.toFixed(2)}%</td>`;
                  })
                  .join("")}
              </tr>
            `
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function renderComplexityTable(host) {
  if (!host) return;
  host.innerHTML = `
    <table class="data-table">
      <thead>
        <tr>
          <th>模型</th>
          <th>参数量(M)</th>
          <th>FLOPs(G)</th>
          <th>训练(ms)</th>
          <th>推理(ms)</th>
        </tr>
      </thead>
      <tbody>
        ${(research.complexity || [])
          .map(
            (item) => `
              <tr class="${item.model === "Ours" ? "is-highlight" : ""}">
                <th>${escapeHtml(item.model)}</th>
                <td>${Number(item.params).toFixed(2)}</td>
                <td>${Number(item.flops).toFixed(3)}</td>
                <td>${Number(item.train).toFixed(2)}</td>
                <td>${Number(item.infer).toFixed(3)}</td>
              </tr>
            `
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function renderRoadmap(host) {
  if (!host) return;
  host.innerHTML = (dispatchVisual.roadmap || [])
    .map(
      (item) => `
        <article class="roadmap-step">
          <span class="card-eyebrow">${escapeHtml(item.phase)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.detail)}</p>
          ${
            Array.isArray(item.points) && item.points.length
              ? `
                <dl class="bridge-points bridge-points--compact">
                  ${item.points
                    .map(
                      (point) => `
                        <div>
                          <dt>${escapeHtml(point.label || "")}</dt>
                          <dd>${escapeHtml(point.value || "")}</dd>
                        </div>
                      `
                    )
                    .join("")}
                </dl>
              `
              : ""
          }
        </article>
      `
    )
    .join("");
}

function renderBackgroundAtlas(host) {
  if (!host) return;

  const stats = (homeVisual.backgroundStats || []).slice(0, 4);
  const drivers = (homeVisual.backgroundDrivers || []).slice(0, 4);

  host.innerHTML = `
    <section class="background-atlas">
      <div class="background-atlas__panel background-atlas__panel--hero">
        <span class="card-eyebrow">背景图谱</span>
        <h3>高比例新能源并网场景下，光伏预测正在从“模型问题”变成“系统问题”</h3>
        <p>装机扩张、气象耦合、政策牵引和行业趋势共同决定了这个项目必须同时兼顾精度、解释和业务承接能力。</p>
      </div>
      <div class="background-atlas__stats">
        ${stats
          .map(
            (item) => `
              <article class="background-atlas__stat">
                <span>${escapeHtml(item.label)}</span>
                <strong>${escapeHtml(item.value)}</strong>
              </article>
            `
          )
          .join("")}
      </div>
      <div class="background-atlas__chain">
        ${drivers
          .map(
            (item, index) => `
              <article class="background-atlas__node">
                <em>${String(index + 1).padStart(2, "0")}</em>
                <strong>${escapeHtml(item.tag || item.title || "")}</strong>
                <p>${escapeHtml(item.title || item.detail || "")}</p>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderArchitectureBoard(host) {
  if (!host) return;

  const board = architectureVisual.board || {};
  const renderList = (items = []) =>
    items
      .map(
        (item) => `
          <li>
            <span></span>
            <p>${escapeHtml(item)}</p>
          </li>
        `
      )
      .join("");

  host.innerHTML = `
    <section class="visual-shell visual-shell--dark architecture-board">
      <div class="visual-shell__head">
        <div>
          <span class="eyebrow eyebrow--soft">平台闭环主图</span>
          <h4>三层系统装置图展示多源数据如何进入模型并转译为预测、解释与调度输出</h4>
        </div>
        <p>输入域完成数据接入与统一治理，引擎域完成 FFT、谱相干增强和变量轴注意力建模，输出域同步生成预测结果、频带解释、风险预警与储能建议。</p>
      </div>
      <div class="architecture-board__grid">
        <article class="architecture-board__column">
          <span class="card-eyebrow">输入域</span>
          <h3>多源输入</h3>
          <ul class="architecture-board__list">
            ${renderList(board.inputs)}
          </ul>
        </article>
        <article class="architecture-board__column architecture-board__column--engine">
          <span class="card-eyebrow">引擎域</span>
          <h3>频域增强建模</h3>
          <ul class="architecture-board__list">
            ${renderList(board.engine)}
          </ul>
        </article>
        <article class="architecture-board__column">
          <span class="card-eyebrow">输出域</span>
          <h3>业务输出</h3>
          <ul class="architecture-board__list">
            ${renderList(board.outputs)}
          </ul>
        </article>
      </div>
      <div class="architecture-board__spine">
        <span>数据进入</span>
        <span>结构学习</span>
        <span>结果转译</span>
      </div>
    </section>
  `;
}

function renderFigureCard(host, figure, options = {}) {
  if (!host || !figure) return;

  host.innerHTML = `
    <figure class="evidence-figure ${options.className || ""}">
      <img
        src="${escapeHtml(figure.src)}"
        alt="${escapeHtml(figure.alt)}"
        width="${escapeHtml(figure.width || 0)}"
        height="${escapeHtml(figure.height || 0)}"
        loading="lazy"
      />
      <figcaption>${escapeHtml(figure.caption)}</figcaption>
    </figure>
  `;
}

function renderChapterSequence(host, items) {
  if (!host) return;

  host.innerHTML = items
    .map(
      (item) => `
        <article class="chapter-card">
          <span class="chapter-card__index">${escapeHtml(item.index)}</span>
          <div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.detail)}</p>
          </div>
        </article>
      `
    )
    .join("");
}

function renderSystemLoop(host, items) {
  if (!host) return;

  const positionClasses = ["loop-node--1", "loop-node--2", "loop-node--3", "loop-node--4", "loop-node--5"];

  host.innerHTML = `
    <div class="loop-shell">
      <div class="loop-orbit" aria-hidden="true"></div>
      <div class="loop-core">
        <span class="card-eyebrow">频域闭环</span>
        <h3>预测结果在系统内继续流向风险判断与动作建议</h3>
        <p>多源数据进入后，经频域增强建模与解释整理，最终输出储能动作、备用安排与滚动修正建议。</p>
      </div>
      ${items
        .map(
          (item, index) => `
            <article class="loop-node ${positionClasses[index] || ""}">
              <span>${escapeHtml(item.index)}</span>
              <h4>${escapeHtml(item.title)}</h4>
              <p>${escapeHtml(item.detail)}</p>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function buildAreaFromPoints(points, baseY) {
  if (!points.length) return "";
  const path = points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(" ");
  const closing = points
    .slice()
    .reverse()
    .map((point) => `L ${point.x.toFixed(1)} ${baseY.toFixed(1)}`)
    .join(" ");
  return `${path} ${closing} Z`;
}

function buildPolylineFromPoints(points) {
  return points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(" ");
}

function buildPolygonPoints(points) {
  return points.map((point) => `${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(" ");
}

function buildPrismFaces(x, baseY, width, height, depthX, depthY = depthX * 0.68) {
  return {
    front: [
      { x, y: baseY - height },
      { x: x + width, y: baseY - height },
      { x: x + width, y: baseY },
      { x, y: baseY },
    ],
    top: [
      { x, y: baseY - height },
      { x: x + depthX, y: baseY - height - depthY },
      { x: x + width + depthX, y: baseY - height - depthY },
      { x: x + width, y: baseY - height },
    ],
    side: [
      { x: x + width, y: baseY - height },
      { x: x + width + depthX, y: baseY - height - depthY },
      { x: x + width + depthX, y: baseY - depthY },
      { x: x + width, y: baseY },
    ],
  };
}

function riskScoreFromLabel(label) {
  if (!label) return 52;
  if (label.includes("中高")) return 78;
  if (label.includes("中低")) return 44;
  if (label.includes("高")) return 88;
  if (label.includes("中")) return 62;
  if (label.includes("低")) return 28;
  return 52;
}

function storageScoreFromText(text) {
  if (!text) return 54;
  if (text.includes("轻度")) return 42;
  if (text.includes("待机")) return 28;
  if (text.includes("预备")) return 60;
  if (text.includes("主动")) return 86;
  if (text.includes("削峰")) return 76;
  if (text.includes("平滑")) return 72;
  if (text.includes("联动")) return 82;
  return 58;
}

function renderEnergyTerrain(host, snapshot) {
  if (!host || !snapshot?.horizon) return;

  const { scenario, horizon, bands, avgConfidence } = snapshot;
  const forecast = horizon.forecast || [];
  const actual = horizon.actual || [];
  const confidence = horizon.confidence || [];
  const width = 860;
  const height = 404;
  const left = 42;
  const right = 164;
  const baseY = 316;
  const innerHeight = 214;
  const depthX = 38;
  const depthY = 24;
  const ceiling = Math.max(maxValue(actual), maxValue(forecast), 1) * 1.14;
  const step = forecast.length > 1 ? (width - left - right) / (forecast.length - 1) : 0;
  const theme = sceneTheme[state.scenario] || sceneTheme.clear;
  const turbulence = (bands || []).find((item) => item.label.includes("扰动"))?.value || average((bands || []).map((item) => item.value));

  const buildPoints = (series, lift = 0) =>
    series.map((value, index) => ({
      x: left + step * index,
      y: baseY - (value / ceiling) * innerHeight - lift,
    }));

  const forecastPoints = buildPoints(forecast, 10);
  const actualPoints = buildPoints(actual, 0);
  const confidencePoints = buildPoints(
    forecast.map((value, index) => value * (0.38 + clamp(confidence[index] || 0.74, 0.42, 0.98) * 0.46)),
    32
  );
  const forecastShadow = forecastPoints.map((point) => ({ x: point.x + depthX, y: point.y - depthY }));
  const actualShadow = actualPoints.map((point) => ({ x: point.x + depthX, y: point.y - depthY }));
  const confidenceShadow = confidencePoints.map((point) => ({ x: point.x + depthX, y: point.y - depthY }));

  const floorLines = Array.from({ length: 5 }, (_, index) => {
    const y = baseY - index * 44;
    return `
      <path
        class="terrain-grid-line"
        d="M ${left} ${y} L ${width - right} ${y} L ${width - right + depthX} ${y - depthY}"
      ></path>
    `;
  }).join("");

  const verticals = (horizon.labels || [])
    .map((label, index) => {
      if (index % 3 !== 0 && index !== forecast.length - 1) return "";
      const x = left + step * index;
      return `
        <g class="terrain-axis-group">
          <path class="terrain-grid-line terrain-grid-line--soft" d="M ${x} ${baseY} L ${x + depthX} ${baseY - depthY}"></path>
          <text x="${x}" y="${baseY + 24}" text-anchor="middle">${escapeHtml(label)}</text>
        </g>
      `;
    })
    .join("");

  const maxBand = Math.max(...(bands || []).map((item) => item.value), 1);
  const bandPrisms = (bands || [])
    .slice(0, 4)
    .map((band, index) => {
      const prismHeight = clamp((band.value / maxBand) * 104, 28, 118);
      const baseX = width - 126 + index * 18;
      const prism = buildPrismFaces(baseX, baseY - 4 + index * 2, 26, prismHeight, 13, 10);
      return `
        <g class="terrain-prism terrain-prism--${index + 1}">
          <polygon class="terrain-prism__front" points="${buildPolygonPoints(prism.front)}"></polygon>
          <polygon class="terrain-prism__top" points="${buildPolygonPoints(prism.top)}"></polygon>
          <polygon class="terrain-prism__side" points="${buildPolygonPoints(prism.side)}"></polygon>
        </g>
      `;
    })
    .join("");

  host.innerHTML = `
    <section class="visual-shell visual-shell--dark terrain-shell">
      <div class="visual-shell__head">
        <div>
          <span class="eyebrow eyebrow--soft">能流地形图</span>
          <h4>${escapeHtml((scenario?.label || "") + "场景下的功率脊线与频带柱群")}</h4>
        </div>
        <p>${escapeHtml(
          `${horizonMeta[state.horizon]?.long || ""}内，预测曲线、真实曲线、置信水平与关键频带被压缩到同一立体视图。`
        )}</p>
      </div>
      <div class="terrain-stats">
        <article>
          <span>平均置信度</span>
          <strong>${avgConfidence}%</strong>
        </article>
        <article>
          <span>扰动频带</span>
          <strong>${Number(turbulence || 0).toFixed(1)}%</strong>
        </article>
        <article>
          <span>峰值时刻</span>
          <strong>${escapeHtml(horizon.peakTime || "-")}</strong>
        </article>
      </div>
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="功率、置信度与频带分布的立体地形图">
        <defs>
          <linearGradient id="terrainForecastFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${theme.accent}" stop-opacity="0.62"></stop>
            <stop offset="100%" stop-color="#ffd58c" stop-opacity="0.14"></stop>
          </linearGradient>
          <linearGradient id="terrainActualFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.36"></stop>
            <stop offset="100%" stop-color="#9fc6ef" stop-opacity="0.12"></stop>
          </linearGradient>
          <linearGradient id="terrainConfidenceFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#89f0d2" stop-opacity="0.28"></stop>
            <stop offset="100%" stop-color="#89f0d2" stop-opacity="0.02"></stop>
          </linearGradient>
        </defs>
        <polygon
          class="terrain-floor"
          points="${buildPolygonPoints([
            { x: left, y: baseY },
            { x: width - right, y: baseY },
            { x: width - right + depthX, y: baseY - depthY },
            { x: left + depthX, y: baseY - depthY },
          ])}"
        ></polygon>
        ${floorLines}
        ${verticals}
        <path class="terrain-surface terrain-surface--confidence" d="${buildAreaFromPoints(confidenceShadow, baseY - depthY)}"></path>
        <path class="terrain-surface terrain-surface--actual-shadow" d="${buildAreaFromPoints(actualShadow, baseY - depthY)}"></path>
        <path class="terrain-surface terrain-surface--forecast-shadow" d="${buildAreaFromPoints(forecastShadow, baseY - depthY)}"></path>
        <path class="terrain-surface terrain-surface--actual" d="${buildAreaFromPoints(actualPoints, baseY)}"></path>
        <path class="terrain-surface terrain-surface--forecast" d="${buildAreaFromPoints(forecastPoints, baseY)}"></path>
        <path class="terrain-line terrain-line--confidence" d="${buildPolylineFromPoints(confidenceShadow)}"></path>
        <path class="terrain-line terrain-line--actual" d="${buildPolylineFromPoints(actualPoints)}"></path>
        <path class="terrain-line terrain-line--forecast" d="${buildPolylineFromPoints(forecastPoints)}"></path>
        ${bandPrisms}
      </svg>
      <div class="terrain-band-list">
        ${(bands || [])
          .slice(0, 4)
          .map(
            (band) => `
              <article>
                <span>${escapeHtml(band.label)}</span>
                <strong>${Number(band.value).toFixed(1)}%</strong>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderSystemTwin(host, snapshot) {
  if (!host) return;

  const layers = architectureVisual.layers || [];
  const descriptors = [
    { metric: "多源输入", detail: "功率 · 气象 · 设备" },
    { metric: "频域引擎", detail: "RevIN · FFT · CVSC" },
    { metric: "动作输出", detail: "风险 · 储能 · 修正" },
  ];
  const width = 860;
  const height = 404;
  const theme = sceneTheme[state.scenario] || sceneTheme.clear;
  const cards = [
    { x: 74, baseY: 306, width: 216, height: 68, depth: 28 },
    { x: 292, baseY: 222, width: 254, height: 84, depth: 32 },
    { x: 572, baseY: 144, width: 180, height: 64, depth: 24 },
  ];

  const boxMarkup = cards
    .map((box, index) => {
      const faces = buildPrismFaces(box.x, box.baseY, box.width, box.height, box.depth);
      const layer = layers[index] || {};
      const descriptor = descriptors[index] || {};
      return `
        <g class="twin-box twin-box--${index + 1}">
          <polygon class="twin-box__front" points="${buildPolygonPoints(faces.front)}"></polygon>
          <polygon class="twin-box__top" points="${buildPolygonPoints(faces.top)}"></polygon>
          <polygon class="twin-box__side" points="${buildPolygonPoints(faces.side)}"></polygon>
          <text x="${box.x + 18}" y="${box.baseY - box.height + 28}" class="twin-box__label">${escapeHtml(layer.name || "")}</text>
          <text x="${box.x + 18}" y="${box.baseY - box.height + 54}" class="twin-box__metric">${escapeHtml(
            descriptor.metric || ""
          )}</text>
          <text x="${box.x + 18}" y="${box.baseY - box.height + 74}" class="twin-box__detail">${escapeHtml(
            descriptor.detail || ""
          )}</text>
        </g>
      `;
    })
    .join("");

  const chips = [
    { x: 64, y: 78, text: snapshot?.scenario?.label || "", tone: "a" },
    { x: 232, y: 52, text: horizonMeta[state.horizon]?.short || "", tone: "b" },
    { x: 600, y: 324, text: snapshot?.horizon?.risk ? `风险 ${snapshot.horizon.risk}` : "", tone: "c" },
  ]
    .filter((item) => item.text)
    .map(
      (chip) => `
        <g class="twin-chip twin-chip--${chip.tone}">
          <rect x="${chip.x}" y="${chip.y}" width="${Math.max(chip.text.length * 14 + 22, 84)}" height="32" rx="14"></rect>
          <text x="${chip.x + 14}" y="${chip.y + 21}">${escapeHtml(chip.text)}</text>
        </g>
      `
    )
    .join("");

  host.innerHTML = `
    <section class="visual-shell visual-shell--dark twin-shell">
      <div class="visual-shell__head">
        <div>
          <span class="eyebrow eyebrow--soft">系统装置图</span>
          <h4>三层系统把输入治理、频域引擎与决策输出组织成统一装置</h4>
        </div>
        <p>${escapeHtml(
          `${snapshot?.scenario?.label || ""}场景下，${horizonMeta[state.horizon]?.short || ""}窗口结果沿着输入层、引擎层和决策层继续流向动作输出。`
        )}</p>
      </div>
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="三层系统装置图">
        <defs>
          <linearGradient id="twinGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${theme.accent}" stop-opacity="0.7"></stop>
            <stop offset="100%" stop-color="#ffd58c" stop-opacity="0.22"></stop>
          </linearGradient>
        </defs>
        <path class="twin-guide" d="M 122 286 L 328 202 L 596 124"></path>
        <path class="twin-guide twin-guide--soft" d="M 202 332 L 402 252 L 666 172"></path>
        ${boxMarkup}
        ${chips}
      </svg>
      <div class="twin-legend">
        ${(architectureVisual.closedLoop || [])
          .slice(0, 5)
          .map(
            (item) => `
              <article>
                <span>${escapeHtml(item.index)}</span>
                <strong>${escapeHtml(item.title)}</strong>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderDecisionPrism(host, snapshot) {
  if (!host || !snapshot?.horizon) return;

  const { horizon, bands, avgConfidence } = snapshot;
  const theme = sceneTheme[state.scenario] || sceneTheme.clear;
  const riskScore = riskScoreFromLabel(horizon.risk);
  const storageScore = storageScoreFromText(horizon.storage);
  const turbulence = (bands || []).find((item) => item.label.includes("扰动"))?.value || average((bands || []).map((item) => item.value));
  const reserveScore = clamp(riskScore * 0.72 + turbulence * 0.58 + (state.horizon === "180" ? 12 : state.horizon === "60" ? 6 : 0), 24, 92);
  const metrics = [
    { label: "风险等级", value: riskScore, note: horizon.risk || "中" },
    { label: "置信水平", value: avgConfidence, note: `${avgConfidence}%` },
    { label: "储能参与", value: storageScore, note: horizon.storage || "-" },
    { label: "备用压力", value: Math.round(reserveScore), note: `${Math.round(reserveScore)} / 100` },
  ];
  const width = 540;
  const height = 404;
  const baseY = 304;
  const startX = 54;
  const gap = 112;
  const prismWidth = 54;
  const prismDepth = 18;

  const prisms = metrics
    .map((metric, index) => {
      const prismHeight = 44 + (metric.value / 100) * 152;
      const faces = buildPrismFaces(startX + gap * index, baseY, prismWidth, prismHeight, prismDepth, 12);
      return `
        <g class="decision-prism decision-prism--${index + 1}">
          <polygon class="decision-prism__front" points="${buildPolygonPoints(faces.front)}"></polygon>
          <polygon class="decision-prism__top" points="${buildPolygonPoints(faces.top)}"></polygon>
          <polygon class="decision-prism__side" points="${buildPolygonPoints(faces.side)}"></polygon>
          <text x="${startX + gap * index + prismWidth / 2}" y="${baseY - prismHeight - 16}" text-anchor="middle" class="decision-prism__value">
            ${Math.round(metric.value)}
          </text>
          <text x="${startX + gap * index + prismWidth / 2}" y="${baseY + 28}" text-anchor="middle" class="decision-prism__label">
            ${escapeHtml(metric.label)}
          </text>
        </g>
      `;
    })
    .join("");

  const ridgePoints = metrics
    .map((metric, index) => {
      const prismHeight = 44 + (metric.value / 100) * 152;
      const x = startX + gap * index + prismWidth / 2 + prismDepth * 0.5;
      const y = baseY - prismHeight - 10;
      return `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");

  host.innerHTML = `
    <section class="visual-shell visual-shell--dark prism-shell">
      <div class="visual-shell__head">
        <div>
          <span class="eyebrow eyebrow--soft">风险-动作棱柱图</span>
          <h4>风险等级、置信水平、储能参与度与备用压力形成联动结构</h4>
        </div>
        <p>${escapeHtml(
          `${horizonMeta[state.horizon]?.short || ""}窗口下，风险等级与置信水平共同决定储能参与强度和备用压力配置。`
        )}</p>
      </div>
      <div class="prism-summary">
        <span>当前动作建议</span>
        <strong>${escapeHtml(horizon.dispatch || "-")}</strong>
        <p>${escapeHtml(horizon.warning || "")}</p>
      </div>
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="风险与动作建议联动棱柱图">
        <defs>
          <linearGradient id="decisionPrismFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${theme.accent}" stop-opacity="0.72"></stop>
            <stop offset="100%" stop-color="#ffd58c" stop-opacity="0.22"></stop>
          </linearGradient>
        </defs>
        <path class="decision-grid" d="M 42 ${baseY} L 492 ${baseY}"></path>
        <path class="decision-grid decision-grid--ridge" d="${ridgePoints}"></path>
        ${prisms}
      </svg>
      <div class="prism-caption">
        ${metrics
          .map(
            (metric) => `
              <article>
                <span>${escapeHtml(metric.label)}</span>
                <strong>${escapeHtml(metric.note)}</strong>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderPlaybook(host, items) {
  if (!host) return;

  host.innerHTML = items
    .map(
      (item) => `
        <article class="playbook-card">
          <span class="card-eyebrow">${escapeHtml(item.tag)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.detail)}</p>
        </article>
      `
    )
    .join("");
}

function renderHomePage() {
  const snapshot = getStageSnapshot();
  const { scenario, horizon, bands, avgConfidence } = snapshot;

  safeText(byId("heroScenarioLabel"), scenario?.label);
  safeText(byId("heroScenarioTitle"), horizon?.title);
  safeText(byId("heroScenarioSummary"), scenario?.summary);
  safeText(byId("heroHorizonText"), horizonMeta[state.horizon]?.long || "");
  safeText(byId("heroNextPower"), horizon?.nextPower);
  safeText(byId("heroDelta"), horizon?.nextDelta);
  safeText(byId("heroPeakTime"), horizon?.peakTime);
  safeText(byId("heroPeakNote"), horizon?.peakNote);
  safeText(byId("heroRiskValue"), horizon?.risk);
  safeText(byId("heroRiskText"), horizon?.warning);
  safeText(byId("heroStorageText"), horizon?.storage);
  safeText(byId("heroDispatchText"), horizon?.dispatch);
  safeText(byId("heroConfidence"), `${avgConfidence}%`);
  safeText(byId("homeSubnote"), `${scenario?.label || ""} · ${horizonMeta[state.horizon]?.long || ""}`);

  renderForecastChart(byId("heroForecastChart"), horizon);
  renderBandCards(byId("heroBandGrid"), bands);
  renderEnergyTerrain(byId("energyTerrain"), snapshot);
  renderMetricCards(byId("proofMetrics"), research.proofMetrics || []);
  renderNarrativeCards(byId("applicationBridge"), homeVisual.applicationBridge || []);
  renderSimpleCards(byId("challengeChain"), homeVisual.challengeChain || [], { className: "insight-card" });
  renderSimpleCards(byId("proofPillars"), homeVisual.proofPillars || [], {
    className: "insight-card insight-card--tall",
  });

  const moduleHost = byId("liveModules");
  if (moduleHost) {
    moduleHost.innerHTML = (homeVisual.liveModules || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  }

  renderJourneyCards(byId("journeyCards"));
}

function renderAnalyticsPage() {
  renderNarrativeCards(byId("experimentSetup"), analyticsVisual.setupCards || []);
  renderDatasetCards(byId("datasetCards"));
  renderComparisonBars(byId("comparisonBars"));
  renderFigureCard(byId("mseTrendFigure"), reportFigures.mseTrend);
  renderMatrix(byId("seasonalHeatmap"), research.seasonalHeatmap, "季节鲁棒性热力图");
  renderMatrix(byId("spectralMatrix"), research.spectralMatrix, "谱相干矩阵");
  renderAblationTable(byId("ablationTable"));
  renderComplexityTable(byId("complexityTable"));
  renderSimpleCards(byId("conclusionCards"), research.conclusions || [], { className: "insight-card" });
}

function renderArchitecturePage() {
  const snapshot = getStageSnapshot();

  safeText(byId("architectureSubnote"), `${snapshot.scenario?.label || ""} · ${horizonMeta[state.horizon]?.short || ""}`);
  renderSystemTwin(byId("systemTwin"), snapshot);
  renderSystemLoop(byId("systemLoop"), architectureVisual.closedLoop || []);
  renderNarrativeCards(byId("architectureBridge"), architectureVisual.capabilityBridge || []);
  renderSimpleCards(byId("supportCards"), architectureVisual.supports || [], { className: "support-card" });
  renderSimpleCards(byId("principleCards"), architectureVisual.principles || [], { className: "insight-card" });
  renderSimpleCards(byId("innovationCards"), architectureVisual.innovations || [], { className: "insight-card" });

  const flowHost = byId("flowSteps");
  if (flowHost) {
    flowHost.innerHTML = (architectureVisual.flow || [])
      .map(
        (item) => `
          <article class="timeline-step">
            <span class="timeline-step__index">${escapeHtml(item.step)}</span>
            <div>
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.detail)}</p>
            </div>
          </article>
        `
      )
      .join("");
  }

  const methodHost = byId("methodSteps");
  if (methodHost) {
    methodHost.innerHTML = (architectureVisual.methodSteps || [])
      .map(
        (item) => `
          <article class="method-step">
            <span>${escapeHtml(item.step)}</span>
            <div>
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.detail)}</p>
            </div>
          </article>
        `
      )
      .join("");
  }

  const layerHost = byId("layerCards");
  if (layerHost) {
    layerHost.innerHTML = (architectureVisual.layers || [])
      .map(
        (item) => `
          <article class="layer-card">
            <h3>${escapeHtml(item.name)}</h3>
            <p>${escapeHtml(item.detail)}</p>
          </article>
        `
      )
      .join("");
  }
}

function renderDispatchPage() {
  const snapshot = getStageSnapshot();
  const { scenario, horizon, bands, avgConfidence } = snapshot;

  safeText(byId("dispatchSubnote"), `${scenario?.label || ""} · ${horizon?.title || ""}`);
  safeText(byId("dispatchScenarioLabel"), scenario?.label);
  safeText(byId("dispatchScenarioTitle"), horizon?.title);
  safeText(byId("dispatchScenarioSummary"), scenario?.summary);
  safeText(byId("dispatchNextPower"), horizon?.nextPower);
  safeText(byId("dispatchDelta"), horizon?.nextDelta);
  safeText(byId("dispatchPeakTime"), horizon?.peakTime);
  safeText(byId("dispatchPeakNote"), horizon?.peakNote);
  safeText(byId("dispatchRiskValue"), horizon?.risk);
  safeText(byId("dispatchRiskText"), horizon?.warning);
  safeText(byId("dispatchStorageText"), horizon?.storage);
  safeText(byId("dispatchActionText"), horizon?.dispatch);
  safeText(byId("dispatchConfidence"), `${avgConfidence}%`);
  safeText(byId("closingStatement"), dispatchVisual.closing);

  renderForecastChart(byId("dispatchChart"), horizon, { compact: true });
  renderBandCards(byId("dispatchBandGrid"), bands, { compact: true });
  renderDecisionPrism(byId("decisionPrism"), snapshot);
  renderPlaybook(byId("dispatchPlaybook"), dispatchVisual.playbook || []);
  renderNarrativeCards(byId("scenarioCases"), dispatchVisual.scenarioCases || [], {
    className: "scenario-case",
    pointsClass: "scenario-case__points",
  });
  renderSimpleCards(byId("impactCards"), dispatchVisual.impactCards || [], { className: "impact-card" });
  renderRoadmap(byId("roadmap"));
  renderSimpleCards(byId("futureCards"), dispatchVisual.future || [], { className: "insight-card" });
}

function renderPage() {
  const page = document.body.dataset.page;
  if (page === "index") renderHomePage();
  if (page === "analytics") renderAnalyticsPage();
  if (page === "architecture") renderArchitecturePage();
  if (page === "dispatch") renderDispatchPage();
}

function renderSystemLoopSummary(host, items) {
  if (!host) return;

  host.innerHTML = `
    <section class="loop-summary-shell">
      <div class="loop-summary-shell__intro">
        <span class="card-eyebrow">系统闭环摘要</span>
        <h3>多源接入、频域建模与建议输出按统一链路推进</h3>
        <p>闭环链路覆盖多源接入、数据治理、频域建模、解释输出与调度建议。</p>
      </div>
      <div class="loop-summary-track">
        ${(items || [])
          .slice(0, 5)
          .map(
            (item) => `
              <article class="loop-summary-card">
                <span>${escapeHtml(item.index)}</span>
                <h4>${escapeHtml(item.title)}</h4>
                <p>${escapeHtml(item.detail)}</p>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderDispatchSnapshot(host, snapshot, playbook) {
  if (!host || !snapshot?.horizon) return;

  const { scenario, horizon, avgConfidence } = snapshot;
  const highlightCards = [
    { label: "风险等级", value: horizon.risk || "-", detail: horizon.warning || "" },
    { label: "储能动作", value: horizon.storage || "-", detail: horizon.dispatch || "" },
    { label: "峰值时刻", value: horizon.peakTime || "-", detail: horizon.peakNote || "" },
    { label: "平均置信度", value: `${avgConfidence}%`, detail: "反映策略保守度与滚动修正需求。" },
  ];

  host.innerHTML = `
    <section class="dispatch-summary-shell">
      <div class="dispatch-summary-shell__hero">
        <div>
          <span class="card-eyebrow">${escapeHtml(scenario?.label || "")}</span>
          <h3>${escapeHtml(horizon.title || "")}</h3>
        </div>
        <p>${escapeHtml(scenario?.summary || "")}</p>
      </div>
      <div class="dispatch-summary-grid">
        ${highlightCards
          .map(
            (item) => `
              <article class="dispatch-summary-card">
                <span>${escapeHtml(item.label)}</span>
                <strong>${escapeHtml(item.value)}</strong>
                <p>${escapeHtml(item.detail)}</p>
              </article>
            `
          )
          .join("")}
      </div>
      <div class="dispatch-summary-actions">
        ${(playbook || [])
          .slice(0, 2)
          .map(
            (item) => `
              <article>
                <span>${escapeHtml(item.tag)}</span>
                <strong>${escapeHtml(item.title)}</strong>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderFlowSteps(host, items) {
  if (!host) return;

  host.innerHTML = (items || [])
    .map(
      (item) => `
        <article class="timeline-step">
          <span class="timeline-step__index">${escapeHtml(item.step)}</span>
          <div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.detail)}</p>
          </div>
        </article>
      `
    )
    .join("");
}

function renderMethodSteps(host, items) {
  if (!host) return;

  host.innerHTML = (items || [])
    .map(
      (item) => `
        <article class="method-step">
          <span>${escapeHtml(item.step)}</span>
          <div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.detail)}</p>
          </div>
        </article>
      `
    )
    .join("");
}

function renderLayerCards(host, items) {
  if (!host) return;

  host.innerHTML = (items || [])
    .map(
      (item) => `
        <article class="layer-card">
          <h3>${escapeHtml(item.name)}</h3>
          <p>${escapeHtml(item.detail)}</p>
        </article>
      `
    )
    .join("");
}

function renderHomePage() {
  renderBackgroundAtlas(byId("backgroundAtlas"));
  renderMetricCards(byId("backgroundStats"), homeVisual.backgroundStats || []);
  renderNarrativeCards(byId("backgroundDrivers"), homeVisual.backgroundDrivers || []);
  renderNarrativeCards(byId("researchGaps"), homeVisual.researchGaps || [], {
    className: "bridge-card bridge-card--dense",
  });
  renderNarrativeCards(byId("positioningCards"), homeVisual.projectPositioning || [], {
    className: "bridge-card bridge-card--dense",
  });
}

function renderArchitecturePage() {
  renderArchitectureBoard(byId("architectureBoard"));
  renderSimpleCards(byId("innovationCards"), architectureVisual.innovations || [], { className: "insight-card" });
  renderFlowSteps(byId("flowSteps"), architectureVisual.flow || []);
  renderNarrativeCards(byId("outputCards"), architectureVisual.outputCards || [], {
    className: "bridge-card bridge-card--dense",
  });
}

function renderDispatchPage() {
  const snapshot = getStageSnapshot();

  renderDispatchSnapshot(byId("dispatchSnapshot"), snapshot, dispatchVisual.playbook || []);
  renderPlaybook(byId("dispatchPlaybook"), dispatchVisual.playbook || []);
  renderNarrativeCards(byId("impactCards"), dispatchVisual.impactCards || [], {
    className: "impact-card impact-card--detailed",
    pointsClass: "bridge-points",
  });
  renderRoadmap(byId("roadmap"));
  renderNarrativeCards(byId("futureCards"), dispatchVisual.future || [], {
    className: "bridge-card bridge-card--dense",
  });
}

function renderStageDetailPage() {
  const snapshot = getStageSnapshot();
  const { scenario, horizon, bands, avgConfidence } = snapshot;

  safeText(byId("detailScenarioLabel"), scenario?.label);
  safeText(byId("detailScenarioTitle"), horizon?.title);
  safeText(byId("detailScenarioSummary"), scenario?.summary);
  safeText(byId("detailNextPower"), horizon?.nextPower);
  safeText(byId("detailDelta"), horizon?.nextDelta);
  safeText(byId("detailPeakTime"), horizon?.peakTime);
  safeText(byId("detailPeakNote"), horizon?.peakNote);
  safeText(byId("detailConfidence"), `${avgConfidence}%`);
  safeText(byId("detailRiskValue"), horizon?.risk);
  safeText(byId("detailRiskText"), horizon?.warning);
  safeText(byId("detailStorageText"), horizon?.storage);
  safeText(byId("detailDispatchText"), horizon?.dispatch);

  renderForecastChart(byId("detailForecastChart"), horizon);
  renderBandCards(byId("detailBandGrid"), bands);
  renderEnergyTerrain(byId("detailTerrain"), snapshot);
  renderDispatchSnapshot(byId("detailDispatchSnapshot"), snapshot, dispatchVisual.playbook || []);
  renderDecisionPrism(byId("decisionPrism"), snapshot);
  renderPlaybook(byId("dispatchPlaybook"), dispatchVisual.playbook || []);
  renderNarrativeCards(byId("scenarioCases"), dispatchVisual.scenarioCases || [], {
    className: "scenario-case",
    pointsClass: "scenario-case__points",
  });
}

function renderSystemDetailPage() {
  const snapshot = getStageSnapshot();

  renderSystemTwin(byId("systemTwin"), snapshot);
  renderSystemLoop(byId("systemLoop"), architectureVisual.closedLoop || []);
  renderNarrativeCards(byId("architectureBridge"), architectureVisual.capabilityBridge || []);
  renderMethodSteps(byId("methodSteps"), architectureVisual.methodSteps || []);
}

function renderDispatchDetailPage() {
  const snapshot = getStageSnapshot();
  const { scenario, horizon, bands, avgConfidence } = snapshot;

  safeText(byId("dispatchSubnote"), `${scenario?.label || ""} 路 ${horizon?.title || ""}`);
  safeText(byId("dispatchScenarioLabel"), scenario?.label);
  safeText(byId("dispatchScenarioTitle"), horizon?.title);
  safeText(byId("dispatchScenarioSummary"), scenario?.summary);
  safeText(byId("dispatchNextPower"), horizon?.nextPower);
  safeText(byId("dispatchDelta"), horizon?.nextDelta);
  safeText(byId("dispatchPeakTime"), horizon?.peakTime);
  safeText(byId("dispatchPeakNote"), horizon?.peakNote);
  safeText(byId("dispatchRiskValue"), horizon?.risk);
  safeText(byId("dispatchRiskText"), horizon?.warning);
  safeText(byId("dispatchStorageText"), horizon?.storage);
  safeText(byId("dispatchActionText"), horizon?.dispatch);
  safeText(byId("dispatchConfidence"), `${avgConfidence}%`);

  renderForecastChart(byId("dispatchChart"), horizon, { compact: true });
  renderBandCards(byId("dispatchBandGrid"), bands, { compact: true });
  renderDecisionPrism(byId("decisionPrism"), snapshot);
  renderPlaybook(byId("dispatchPlaybook"), dispatchVisual.playbook || []);
  renderNarrativeCards(byId("scenarioCases"), dispatchVisual.scenarioCases || [], {
    className: "scenario-case",
    pointsClass: "scenario-case__points",
  });
}

function renderPage() {
  const page = document.body.dataset.page;
  if (page === "cover") return;
  if (page === "index") renderHomePage();
  if (page === "analytics") renderAnalyticsPage();
  if (page === "architecture") renderArchitecturePage();
  if (page === "dispatch") renderDispatchPage();
  if (page === "stage-detail") renderStageDetailPage();
  if (page === "system-detail") renderSystemDetailPage();
  if (page === "dispatch-detail") renderDispatchDetailPage();
}

function syncUi() {
  const normalized = normalizeSelection(scenarios, state);
  state.scenario = normalized.scenario;
  state.horizon = normalized.horizon;
  persistState();
  applySceneTheme();
  updateActiveControls();
  renderPage();
}

function handleControlClick(event) {
  const sceneButton = event.target.closest("[data-scenario-option]");
  if (sceneButton) {
    state.scenario = sceneButton.dataset.scenarioOption;
    syncUi();
    return;
  }

  const horizonButton = event.target.closest("[data-horizon-option]");
  if (horizonButton) {
    state.horizon = horizonButton.dataset.horizonOption;
    syncUi();
  }
}

function initRevealObserver() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  items.forEach((item) => observer.observe(item));
}

function jumpToHashTarget() {
  const hash = window.location.hash || "";
  if (!hash.startsWith("#") || hash.length < 2) return;

  const target = byId(hash.slice(1));
  if (!target || typeof target.scrollIntoView !== "function") return;

  try {
    target.scrollIntoView({ block: "start" });
  } catch (error) {
    target.scrollIntoView();
  }
}

function init() {
  fillProjectFields();
  markCurrentPage();
  renderScenarioControls();
  renderHorizonControls();
  updateStatefulLinks();
  document.addEventListener("click", handleControlClick);
  initRevealObserver();
  syncUi();
  jumpToHashTarget();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init, { once: true });
} else {
  init();
}
