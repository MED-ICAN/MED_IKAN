(function () {
  const CM_PER_IN = 2.54;

  function detectCategory(container, safePayload) {
    const explicit =
      safePayload.category ||
      safePayload.frame_theme ||
      container.dataset.fscCategory ||
      container.dataset.category;

    if (
      explicit &&
      explicit !== "auto" &&
      explicit !== "general" &&
      explicit !== "mechanical" &&
      explicit !== "furniture"
    ) {
      return String(explicit).toLowerCase();
    }

    const haystack = [
      safePayload.title,
      safePayload.productTitle,
      safePayload.productType,
      Array.isArray(safePayload.tags) ? safePayload.tags.join(" ") : safePayload.tags,
      container.dataset.productTitle,
      container.dataset.productType,
      container.dataset.productTags,
      window.location?.pathname || "",
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    if (
      haystack.includes("snowboard boot") ||
      haystack.includes("ski boot") ||
      haystack.includes("snow boot") ||
      haystack.includes("mondopoint")
    ) {
      return "snow_boots";
    }
    if (
      haystack.includes("snowboard") ||
      haystack.includes("splitboard") ||
      haystack.includes("ski") ||
      haystack.includes("snow gear") ||
      haystack.includes("binding")
    ) {
      return "snowboard";
    }
    if (
      haystack.includes("running shoe") ||
      haystack.includes("everyday shoe") ||
      haystack.includes("sneaker") ||
      haystack.includes("shoe") ||
      haystack.includes("footwear")
    ) {
      return "shoes";
    }
    if (
      haystack.includes("hiking boot") ||
      haystack.includes("trail boot") ||
      haystack.includes("boot")
    ) {
      return "boots";
    }

    return "apparel";
  }

  function convertValue(raw, fromUnit, toUnit) {
    if (fromUnit === toUnit || raw === null || raw === undefined) return raw;
    const str = String(raw).trim();
    if (!str) return str;

    return str.replace(/-?\d+(\.\d+)?/g, (match) => {
      const num = parseFloat(match);
      if (Number.isNaN(num)) return match;
      const converted = toUnit === "in" ? num / CM_PER_IN : num * CM_PER_IN;
      return Number(converted.toFixed(1)).toString();
    });
  }

  function escapeHtml(val) {
    return String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderChartBody(container, payload, activeUnit) {
    if (!container) return;

    const safePayload = payload && typeof payload === "object" ? payload : {};
    const { baseUnit = "cm", fitNotes, chart } = safePayload;
    const unit = activeUnit === "in" || activeUnit === "cm" ? activeUnit : baseUnit;

    const category = detectCategory(container, safePayload);
    container.setAttribute("data-fsc-category", category);

    const columns = Array.isArray(chart?.columns) ? chart.columns : [];
    const rows = Array.isArray(chart?.rows) ? chart.rows : [];
    const hasConvertible = columns.some((c) => Boolean(c && c.convertible));

    const toolbarHtml = hasConvertible
      ? `<div class="fsc-toolbar">
          <div class="fsc-unit-toggle" role="group" aria-label="Measurement unit">
            <button type="button" class="fsc-unit-btn ${unit === "cm" ? "is-active" : ""}" data-unit="cm">cm</button>
            <button type="button" class="fsc-unit-btn ${unit === "in" ? "is-active" : ""}" data-unit="in">in</button>
          </div>
        </div>`
      : "";

    const headHtml =
      columns.length > 0
        ? `<thead><tr>${columns
            .map((col) => `<th>${escapeHtml(col?.label ?? col ?? "")}</th>`)
            .join("")}</tr></thead>`
        : "";

    const bodyHtml =
      rows.length > 0
        ? `<tbody>${rows
            .map((row) => {
              const cells = Array.isArray(row)
                ? row
                : columns.map((col, idx) =>
                    col?.key ? row?.[col.key] : row?.[`c${idx + 1}`],
                  );
              return `<tr>${cells
                .map((cell, idx) => {
                  const isConv = Boolean(columns[idx]?.convertible);
                  const formatted = isConv
                    ? convertValue(cell, baseUnit, unit)
                    : cell;
                  return `<td>${escapeHtml(formatted)}</td>`;
                })
                .join("")}</tr>`;
            })
            .join("")}</tbody>`
        : "";

    const notesHtml = fitNotes
      ? `<div class="fsc-notes">${escapeHtml(fitNotes)}</div>`
      : "";

    container.innerHTML = `${toolbarHtml}<table class="fsc-table">${headHtml}${bodyHtml}</table>${notesHtml}`;
  }

  window.FitSpecChart = Object.assign(window.FitSpecChart || {}, {
    convertValue,
    detectCategory,
    renderChartBody,
  });
})();