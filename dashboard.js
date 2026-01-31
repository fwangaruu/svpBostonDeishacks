

(function () {
  const config = window.DashboardConfig;
  if (!config || !config.organization || !config.categories) {
    document.body.innerHTML = "<p style='padding:2rem;'>No dashboard config found. Set <code>window.DashboardConfig</code> with <code>organization</code> and <code>categories</code> (see js/config.js).</p>";
    return;
  }

  const org = config.organization;
  const categories = config.categories;
  const categoryIds = Object.keys(categories);

  const formatPercent = (n) => (n * 100).toFixed(1) + "%";

  const chartColors = {
    primary: ["#0d5c4a", "#1a7a64", "#2d9d82", "#4ab89a"],
    risk: "#b54a3a",
    positive: "#2d6a4f",
    negative: "#b54a3a",
  };

  function renderHeader() {
    document.title = (org.name || "Executive Dashboard") + " — Executive Dashboard";
    const nameEl = document.getElementById("org-name");
    const missionEl = document.getElementById("org-mission");
    const metaEl = document.getElementById("org-meta");
    if (nameEl) nameEl.textContent = org.name || "";
    if (missionEl) missionEl.textContent = org.mission || "";
    if (metaEl && Array.isArray(org.meta)) {
      metaEl.innerHTML = org.meta.map((m) => "<span>" + escapeHtml(m) + "</span>").join("");
    }
  }

  function renderNav() {
    const nav = document.getElementById("category-nav");
    if (!nav) return;
    const select = document.createElement("select");
    select.setAttribute("aria-label", "Jump to section");
    select.className = "category-select";
    select.innerHTML =
      '<option value="">Jump to section…</option>' +
      categoryIds
        .map((id) => {
          const cat = categories[id];
          const label = cat.label || id;
          return '<option value="' + escapeAttr(id) + '">' + escapeHtml(label) + "</option>";
        })
        .join("");
    select.addEventListener("change", function () {
      const id = this.value;
      if (!id) return;
      const section = document.getElementById(id);
      if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
      this.value = "";
    });
    nav.appendChild(select);
  }

  function renderSections() {
    const container = document.getElementById("dashboard-sections");
    if (!container) return;
    container.innerHTML = categoryIds
      .map(
        (id) => {
          const cat = categories[id];
          const label = cat.label || id;
          const period = cat.period || "";
          const isDonationsDropdown = id === "donations";
          const content =
            '<div class="kpi-grid" data-category="' +
            escapeAttr(id) +
            '"></div>' +
            '<div class="chart-row">' +
            '<div class="chart-wrap"><canvas id="chart-' +
            escapeAttr(id) +
            '-0" aria-label="Chart 1"></canvas></div>' +
            '<div class="chart-wrap"><canvas id="chart-' +
            escapeAttr(id) +
            '-1" aria-label="Chart 2"></canvas></div>' +
            "</div>" +
            '<div class="insights" data-category="' +
            escapeAttr(id) +
            '"></div>';
          if (isDonationsDropdown) {
            return (
              '<section id="' +
              escapeAttr(id) +
              '" class="category-section category-section--dropdown">' +
              '<details class="category-dropdown" open>' +
              '<summary class="category-dropdown__summary">' +
              '<span class="category-dropdown__label">' +
              escapeHtml(label) +
              "</span>" +
              (period ? '<span class="category-dropdown__period">' + escapeHtml(period) + "</span>" : "") +
              '<span class="category-dropdown__chevron" aria-hidden="true"></span>' +
              "</summary>" +
              '<div class="category-dropdown__body">' +
              content +
              "</div>" +
              "</details>" +
              "</section>"
            );
          }
          return (
            '<section id="' +
            escapeAttr(id) +
            '" class="category-section">' +
            "<h2>" +
            escapeHtml(label) +
            "</h2>" +
            (period ? '<p class="section-meta">' + escapeHtml(period) + "</p>" : "") +
            content +
            "</section>"
          );
        }
      )
      .join("");
  }

  function renderKpis() {
    categoryIds.forEach((id) => {
      const cat = categories[id];
      if (!cat.kpis || !cat.kpis.length) return;
      const container = document.querySelector('.kpi-grid[data-category="' + id + '"]');
      if (!container) return;
      container.innerHTML = cat.kpis
        .map((k) => {
          let val = k.value;
          if (k.format === "percent" && typeof k.raw === "number" && val === undefined) val = formatPercent(k.raw);
          const valueClass = k.positive === false ? "value negative" : k.positive === true ? "value positive" : "value";
          return '<div class="kpi-card"><span class="label">' + escapeHtml(k.label) + "</span><span class=\"" + valueClass + "\">" + escapeHtml(String(val)) + "</span></div>";
        })
        .join("");
    });
  }

  function renderInsights() {
    categoryIds.forEach((id) => {
      const cat = categories[id];
      const i = cat.insights;
      if (!i) return;
      const container = document.querySelector('.insights[data-category="' + id + '"]');
      if (!container) return;
      const cards = [
        { title: "Summary", text: i.summary, type: "" },
        { title: "Key risk", text: i.key_risk, type: "risk" },
        { title: "Recommended action", text: i.recommended_action, type: "action" },
        {
          title: "Impact estimate",
          text: i.impact_estimate,
          type: "",
          extra: i.confidence_level ? '<span class="confidence">Confidence: ' + escapeHtml(i.confidence_level) + "</span>" : "",
        },
      ];
      container.innerHTML = cards
        .map(
          (c) =>
            '<div class="insight-card ' +
            c.type +
            '"><h3>' +
            escapeHtml(c.title) +
            "</h3><p>" +
            escapeHtml(c.text) +
            "</p>" +
            (c.extra ? '<div class="impact">' + c.extra + "</div>" : "") +
            "</div>"
        )
        .join("");
    });
  }

  function escapeHtml(s) {
    const div = document.createElement("div");
    div.textContent = s;
    return div.innerHTML;
  }
  function escapeAttr(s) {
    return String(s).replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function hideEmptyChartSlot(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (canvas && canvas.parentNode) canvas.parentNode.classList.add("chart-empty");
  }

  function createChart(canvasId, chartConfig) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || !chartConfig) return null;
    const ctx = canvas.getContext("2d");
    return new Chart(ctx, {
      type: chartConfig.type || "bar",
      data: chartConfig.data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: "bottom" } },
        scales: chartConfig.scales || {},
        ...chartConfig.options,
      },
    });
  }

  function buildCharts() {
    categoryIds.forEach((id) => {
      const cat = categories[id];
      const slot0 = "chart-" + id + "-0";
      const slot1 = "chart-" + id + "-1";

      if (id === "donations") {
        if (!cat.fundingMix) hideEmptyChartSlot(slot0);
        if (!(cat.growthRates && cat.growthRates.labels && cat.growthRates.values)) hideEmptyChartSlot(slot1);
        if (cat.fundingMix) {
          const m = cat.fundingMix;
          const labels = Object.keys(m);
          const values = labels.map((k) => m[k]);
          createChart(slot0, {
            type: "doughnut",
            data: {
              labels: labels.map((l) => l.charAt(0).toUpperCase() + l.slice(1)),
              datasets: [{ data: values, backgroundColor: chartColors.primary }],
            },
          });
        }
        if (cat.growthRates && cat.growthRates.labels && cat.growthRates.values) {
          const g = cat.growthRates;
          createChart(slot1, {
            type: "bar",
            data: {
              labels: g.labels,
              datasets: [
                {
                  label: "Growth rate",
                  data: g.values,
                  backgroundColor: g.values.map((v) => (v >= 0 ? chartColors.positive : chartColors.negative)),
                },
              ],
            },
            options: {
              indexAxis: "y",
              scales: {
                x: {
                  min: typeof g.values[0] === "number" ? Math.min(-15, ...g.values) - 2 : -15,
                  max: typeof g.values[0] === "number" ? Math.max(15, ...g.values) + 2 : 15,
                  ticks: { callback: (v) => v + "%" },
                },
              },
            },
          });
        }
      }

      if (id === "expenses") {
        if (!cat.allocation) hideEmptyChartSlot(slot0);
        if (!(cat.categories && cat.categories.length)) hideEmptyChartSlot(slot1);
        if (cat.allocation) {
          const a = cat.allocation;
          const labels = Object.keys(a).map((k) => k.charAt(0).toUpperCase() + k.slice(1));
          const values = Object.values(a);
          createChart(slot0, {
            type: "doughnut",
            data: {
              labels,
              datasets: [{ data: values, backgroundColor: chartColors.primary }],
            },
          });
        }
        if (cat.categories && cat.categories.length) {
          createChart(slot1, {
            type: "bar",
            data: {
              labels: cat.categories.map((c) => c.name.replace(/ & /g, " &\n")),
              datasets: [
                {
                  label: "Amount ($K)",
                  data: cat.categories.map((c) => (c.value || 0) / 1000),
                  backgroundColor: chartColors.primary[0],
                },
              ],
            },
            options: { indexAxis: "y", scales: { x: { beginAtZero: true } } },
          });
        }
      }

      if (id === "programs") {
        if (!(cat.outcomes && cat.outcomes.length)) hideEmptyChartSlot(slot0);
        if (!(cat.utilization && cat.utilization.length)) hideEmptyChartSlot(slot1);
        if (cat.outcomes && cat.outcomes.length) {
          createChart(slot0, {
            type: "bar",
            data: {
              labels: cat.outcomes.map((o) => o.name),
              datasets: [
                { label: "Rate (%)", data: cat.outcomes.map((o) => o.value), backgroundColor: chartColors.primary },
              ],
            },
            options: {
              scales: { y: { max: 100, beginAtZero: true, ticks: { callback: (v) => v + "%" } } },
            },
          });
        }
        if (cat.utilization && cat.utilization.length) {
          createChart(slot1, {
            type: "bar",
            data: {
              labels: cat.utilization.map((u) => u.name),
              datasets: [
                {
                  label: "Utilization (%)",
                  data: cat.utilization.map((u) => u.value),
                  backgroundColor: chartColors.primary,
                },
              ],
            },
            options: {
              scales: { y: { max: 100, beginAtZero: true, ticks: { callback: (v) => v + "%" } } },
            },
          });
        }
      }

      if (id === "cashflow") {
        if (!(cat.monthlyFlow && cat.monthlyFlow.length)) hideEmptyChartSlot(slot0);
        if (!(cat.obligations && cat.obligations.length)) hideEmptyChartSlot(slot1);
        if (cat.monthlyFlow && cat.monthlyFlow.length) {
          const f = cat.monthlyFlow;
          createChart(slot0, {
            type: "line",
            data: {
              labels: f.map((x) => x.month),
              datasets: [
                {
                  label: "Inflow ($K)",
                  data: f.map((x) => x.inflow),
                  borderColor: chartColors.positive,
                  fill: false,
                },
                {
                  label: "Outflow ($K)",
                  data: f.map((x) => x.outflow),
                  borderColor: chartColors.negative,
                  fill: false,
                },
              ],
            },
            options: { scales: { y: { beginAtZero: true } } },
          });
        }
        if (cat.obligations && cat.obligations.length) {
          createChart(slot1, {
            type: "bar",
            data: {
              labels: cat.obligations.map((o) => o.name),
              datasets: [
                {
                  label: "Amount ($K)",
                  data: cat.obligations.map((o) => o.value),
                  backgroundColor: chartColors.primary,
                },
              ],
            },
            options: { indexAxis: "y", scales: { x: { beginAtZero: true } } },
          });
        }
      }

      if (id === "engagement") {
        if (!(cat.channels && cat.channels.length)) hideEmptyChartSlot(slot0);
        if (!cat.retentionData) hideEmptyChartSlot(slot1);
        if (cat.channels && cat.channels.length) {
          createChart(slot0, {
            type: "bar",
            data: {
              labels: cat.channels.map((c) => c.name),
              datasets: [
                {
                  label: "Engagement score",
                  data: cat.channels.map((c) => c.value),
                  backgroundColor: chartColors.primary,
                },
              ],
            },
            options: { scales: { y: { max: 100, beginAtZero: true } } },
          });
        }
        if (cat.retentionData) {
          const r = cat.retentionData;
          createChart(slot1, {
            type: "doughnut",
            data: {
              labels: ["Retained", "Lapsed"],
              datasets: [
                {
                  data: [r.retained, r.lapsed],
                  backgroundColor: [chartColors.positive, chartColors.risk],
                },
              ],
            },
          });
        }
      }
    });
  }

  renderHeader();
  renderNav();
  renderSections();
  renderKpis();
  renderInsights();
  buildCharts();
})();
