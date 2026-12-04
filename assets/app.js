// Robot Settings, file:// and static hosting.
(function runManual() {
  "use strict";
  const data = window.VC_MANUAL;
  if (!data) return;
  const byId = (id) => document.getElementById(id);
  const pages = new Map(data.pages.map(([id, label, chinese]) => [id, { id, label, chinese, element: byId(id) }]));
  const fields = new Map(data.fields.map((field) => [field.id, field]));
  const priorSelection = new Map();
  const inspector = byId("field-inspector");
  const fieldDialog = byId("field-dialog");
  const searchDialog = byId("search-dialog");
  const screenDialog = byId("screen-dialog");
  const searchInput = byId("search-input");
  const toast = byId("live-message");
  const compact = matchMedia("(max-width: 740px)");
  let currentPage = "common";
  let selectedField = "";
  let animation = 0;
  let toastTimer = 0;
  let pendingFocus = false;

  function encodeHtml(value) {
    return String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
  }

  function hashId(hash) {
    try { return decodeURIComponent(hash.replace(/^#/, "")); }
    catch { return ""; }
  }

  function reveal(element) {
    for (let parent = element?.parentElement; parent; parent = parent.parentElement) {
      if (parent.tagName === "DETAILS") parent.open = true;
    }
  }

  function applyDisclosureLabel(page) {
    const groups = [...page.element.querySelectorAll(".param-group")];
    const button = page.element.querySelector("[data-disclose]");
    button.textContent = groups.every((group) => group.open) ? "收起全部" : "展开全部";
  }

  function inspect(field, popUp) {
    const old = byId(selectedField);
    old?.classList.remove("is-selected");
    old?.removeAttribute("aria-current");
    selectedField = field.id;
    priorSelection.set(field.page, field);
    const row = byId(field.id);
    row.classList.add("is-selected");
    row.setAttribute("aria-current", "true");
    const body = `<div class="field-detail">
      <p class="field-meta">${encodeHtml(field.group)}</p>
      <h3>${encodeHtml(field.label)}</h3>
      <dl>
        <dt>截图当前值</dt><dd class="current">${encodeHtml(field.value)}</dd>
        <dt>含义</dt><dd>${encodeHtml(field.meaning)}</dd>
        <dt>调整作用</dt><dd>${encodeHtml(field.effect)}</dd>
        <dt>离线配置建议</dt><dd class="suggest">${encodeHtml(field.recommend)}</dd>
      </dl>
      <div class="detail-actions"><a href="#${encodeHtml(field.target)}">查看对应原文</a>
      <button type="button" class="link-button" data-copy-link="${encodeHtml(field.id)}">复制参数链接</button></div>
      </div>`;
    inspector.innerHTML = body;
    inspector.hidden = false;
    pages.get(field.page).element.querySelector("[data-inspector-mount]").append(inspector);
    if (compact.matches && popUp) {
      fieldDialog.querySelector("[data-field-dialog-body]").innerHTML = body;
      if (!fieldDialog.open) fieldDialog.showModal();
    } else if (fieldDialog.open) {
      fieldDialog.close();
    }
  }

  function renderRoute(options = {}) {
    const id = hashId(location.hash);
    const pageKey = id === "solver" ? "solver-process" : id.split("--")[0];
    const page = pages.get(pageKey) ?? pages.get(currentPage);
    const field = fields.get(id);
    const belongs = pages.has(pageKey) || id === "solver";
    const previous = currentPage;
    currentPage = page.id;
    for (const entry of pages.values()) entry.element.hidden = entry.id !== page.id;
    document.querySelectorAll("[data-nav]").forEach((link) => {
      const active = link.dataset.nav === page.id || (link.dataset.nav === "solver" && page.id.startsWith("solver-"));
      link.classList.toggle("is-current", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    const target = id === "solver" ? page.element : (id ? byId(id) : null);
    if (field) reveal(target);
    if (field || previous !== currentPage || !selectedField || options.initial) {
      const initialField = data.fields.find((item) => item.page === page.id);
      inspect(field ?? priorSelection.get(page.id) ?? initialField, Boolean(field));
    } else if (fieldDialog.open) {
      fieldDialog.close();
    }
    if (target) reveal(target);
    applyDisclosureLabel(page);
    cancelAnimationFrame(animation);
    const moveFocus = pendingFocus || options.focus;
    pendingFocus = false;
    if (id === "top") {
      window.scrollTo({ top: 0 });
    } else if (target && (belongs || id === "main")) {
      animation = requestAnimationFrame(() => {
        if (field) {
          if (!compact.matches) target.scrollIntoView({ block: "nearest", inline: "nearest" });
        } else {
          target.scrollIntoView({ block: "start", inline: "nearest" });
        }
        if (moveFocus && !(field && compact.matches)) target.focus?.({ preventScroll: true });
      });
    } else if (!id && !options.initial) window.scrollTo({ top: 0 });
  }

  function notify(message) {
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
  }

  async function copy(value, container) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        notify("已复制");
        return;
      }
    } catch {
      // A file opened offline may lack the clipboard permission.
    }
    const previous = document.activeElement;
    const scratch = document.createElement("textarea");
    scratch.value = value;
    scratch.readOnly = true;
    scratch.className = "visually-hidden";
    scratch.setAttribute("aria-label", "可复制内容");
    (container ?? document.body).append(scratch);
    scratch.focus();
    scratch.select();
    let copied = false;
    try { copied = document.execCommand("copy"); } catch { /* keep the selectable text */ }
    if (copied) {
      scratch.remove();
      previous?.focus();
      notify("已复制");
    } else {
      scratch.className = "copy-area";
      scratch.rows = 4;
      scratch.select();
      notify("已选中，按 Ctrl+C 或长按复制");
    }
  }

  function normalize(value) { return String(value).normalize("NFKC").toLocaleLowerCase("zh-CN").trim(); }

  function buildSearchIndex() {
    const index = data.fields.map((field) => ({
      id: field.id,
      page: field.page,
      title: field.label,
      detail: `${field.group} · ${field.value} · ${field.meaning}`,
      text: `${field.label} ${field.group} ${field.value} ${field.meaning} ${field.effect} ${field.recommend}`,
      priority: 35
    }));
    const headings = new Map(data.headings.map((item) => [item.id, item.title]));
    for (const head of data.headings) {
      index.push({ ...head, detail: "原文标题", text: head.title, priority: 25 });
    }
    for (const page of pages.values()) {
      let target = page.id + "--reading";
      page.element.querySelectorAll(".article h3[id], .article h4[id], .article h5[id], .article p[data-text-section], .article tr, .article li").forEach((node) => {
        if (node.id) { target = node.id; return; }
        const paragraph = node.textContent.replace(/\s+/g, " ").trim();
        if (!paragraph) return;
        index.push({
          id: node.dataset.textSection || target, page: page.id,
          title: headings.get(node.dataset.textSection || target) ?? page.chinese,
          detail: paragraph.length > 120 ? paragraph.slice(0, 119) + "…" : paragraph,
          text: paragraph, priority: 0
        });
      });
    }
    return index.map((item) => {
      const page = pages.get(item.page);
      const section = item.page.startsWith("solver-") ? "Solver › " + page.label : page.label;
      return { ...item, section, key: normalize(item.title), haystack: normalize(`${section} ${item.text}`) };
    });
  }

  const searchIndex = buildSearchIndex();

  function runSearch() {
    const full = normalize(searchInput.value);
    const status = searchDialog.querySelector(".search-status");
    const container = searchDialog.querySelector(".search-results");
    container.replaceChildren();
    if (!full) {
      status.textContent = "输入英文参数、中文关键词或数值。";
      return;
    }
    const words = full.split(/\s+/);
    const rank = (item) => item.priority + (item.key === full ? 150 : item.key.startsWith(full) ? 80 : item.key.includes(full) ? 45 : 0)
      + (item.haystack.includes(full) ? 10 : 0);
    const matches = searchIndex.filter((item) => words.every((word) => item.haystack.includes(word))).sort((a, b) => rank(b) - rank(a));
    const locations = new Map();
    for (const item of matches) if (!locations.has(item.id)) locations.set(item.id, item);
    const byTarget = [...locations.values()];
    const visible = byTarget.slice(0, 36);
    status.textContent = byTarget.length ? `${byTarget.length} 处匹配${visible.length < byTarget.length ? "，显示相关度最高的 36 处" : ""}` : "没有找到匹配项。";
    for (const item of visible) {
      const link = document.createElement("a");
      link.href = `#${item.id}`;
      link.innerHTML = `<strong>${encodeHtml(item.title)}</strong><small>${encodeHtml(item.section)} · ${encodeHtml(item.detail)}</small>`;
      container.append(link);
    }
  }

  function openSearch() {
    if (screenDialog.open) screenDialog.close();
    if (fieldDialog.open) fieldDialog.close();
    if (!searchDialog.open) searchDialog.showModal();
    runSearch();
    searchInput.focus();
    searchInput.select();
  }

  function openScreen(button) {
    const source = `assets/screenshots/${button.dataset.screen}`;
    screenDialog.querySelector(".screen-frame").classList.remove("is-zoomed");
    screenDialog.querySelector("[data-zoom]").textContent = "原始大小";
    screenDialog.querySelector("[data-zoom]").setAttribute("aria-pressed", "false");
    screenDialog.querySelector("h2").textContent = `${button.dataset.title} · 原始截图`;
    screenDialog.querySelector("[data-open-image]").href = source;
    const picture = screenDialog.querySelector("img");
    picture.alt = `Visual Components 5.2 ARC-2000i ${button.dataset.title} 设置截图`;
    picture.src = source;
    if (!screenDialog.open) screenDialog.showModal();
    screenDialog.querySelector(".screen-frame").scrollTop = 0;
  }

  document.addEventListener("click", (event) => {
    const element = event.target.closest("a, button");
    if (!element) return;
    if (element.matches("[data-open-search]")) openSearch();
    else if (element.matches("[data-screen]")) openScreen(element);
    else if (element.matches("[data-dismiss]")) element.closest("dialog")?.close();
    else if (element.matches("[data-zoom]")) {
      const zoomed = screenDialog.querySelector(".screen-frame").classList.toggle("is-zoomed");
      element.setAttribute("aria-pressed", String(zoomed));
      element.textContent = zoomed ? "适合窗口" : "原始大小";
    } else if (element.matches("[data-disclose]")) {
      const page = pages.get(currentPage);
      const sections = [...page.element.querySelectorAll(".param-group")];
      const expand = !sections.every((group) => group.open);
      sections.forEach((group) => { group.open = expand; });
      applyDisclosureLabel(page);
    } else if (element.matches("[data-copy-link]")) {
      copy(location.href.split("#")[0] + "#" + encodeURIComponent(element.dataset.copyLink), element.closest("dialog"));
    } else if (element.matches('a[href^="#"]') && !event.ctrlKey && !event.shiftKey && !event.metaKey && !event.altKey) {
      if (searchDialog.open) searchDialog.close();
      if (fieldDialog.open) fieldDialog.close();
      const hash = element.getAttribute("href");
      pendingFocus = event.detail === 0 || element.closest(".search-results") !== null;
      if (hashId(hash) === hashId(location.hash)) {
        event.preventDefault();
        renderRoute();
      }
    }
  });

  document.querySelectorAll(".param-group").forEach((group) => {
    group.addEventListener("toggle", () => {
      if (group.closest("[data-page]").id === currentPage) applyDisclosureLabel(pages.get(currentPage));
    });
  });
  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
  });
  searchInput.addEventListener("input", runSearch);
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") searchDialog.querySelector(".search-results a")?.click();
    if (event.key === "ArrowDown") {
      event.preventDefault();
      searchDialog.querySelector(".search-results a")?.focus();
    }
  });
  document.addEventListener("keydown", (event) => {
    const typing = event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable]");
    if (((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") || (!typing && event.key === "/")) {
      event.preventDefault();
      openSearch();
    }
  });
  window.addEventListener("hashchange", () => renderRoute());
  compact.addEventListener("change", () => { if (!compact.matches && fieldDialog.open) fieldDialog.close(); });

  const presetWidget = document.querySelector("[data-presets]");
  if (presetWidget) {
    let chosen = 1;
    presetWidget.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      if (button.hasAttribute("data-preset")) {
        chosen = Number(button.dataset.preset);
        const preset = data.presets[chosen];
        presetWidget.querySelectorAll("[data-preset]").forEach((option) => option.setAttribute("aria-pressed", String(Number(option.dataset.preset) === chosen)));
        presetWidget.querySelector("[data-preset-name]").textContent = preset.name;
        presetWidget.querySelector("[data-preset-description]").textContent = preset.description;
        presetWidget.querySelector("[data-preset-note]").hidden = chosen === 1;
        presetWidget.querySelectorAll("[data-metric]").forEach((metric, index) => { metric.textContent = preset.rows[index + 1][1]; });
        const tbody = presetWidget.querySelector("tbody");
        tbody.innerHTML = preset.rows.map(([label, value]) => `<tr><th scope="row">${encodeHtml(label)}</th><td>${encodeHtml(value)}</td></tr>`).join("");
      } else if (button.hasAttribute("data-copy-preset")) {
        const preset = data.presets[chosen];
        copy([preset.name, ...preset.rows.map(([label, value]) => `${label}\t${value}`)].join("\n"), presetWidget);
      }
    });
  }

  const checklist = document.querySelector("[data-checklist]");
  if (checklist) {
    const storageKey = "vc52-robot-settings-checklist-v1";
    const boxes = [...checklist.querySelectorAll("input[type=checkbox]")];
    let restored = [];
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
      if (Array.isArray(stored)) restored = stored;
    } catch { /* The checklist stays usable without storage. */ }
    const update = () => {
      const selected = boxes.filter((box) => box.checked).map((box) => box.value);
      checklist.querySelector("progress").value = selected.length;
      checklist.querySelector("output").textContent = `${selected.length}/${boxes.length}`;
      try { localStorage.setItem(storageKey, JSON.stringify(selected)); } catch { /* storage is optional */ }
    };
    boxes.forEach((box) => { box.checked = restored.includes(box.value); });
    checklist.addEventListener("change", update);
    checklist.querySelector("[data-reset-checks]").addEventListener("click", () => {
      boxes.forEach((box) => { box.checked = false; });
      update();
    });
    update();
  }

  document.documentElement.classList.add("js");
  renderRoute({ initial: true });
})();

(function activateDiagrams(demoValues) {
  "use strict";
  const svgNS = "http://www.w3.org/2000/svg";
  function paintDots(container, rows) {
    const dots = document.createDocumentFragment();
    for (const [x, y, r] of rows) {
      const dot = document.createElementNS(svgNS, "circle");
      dot.setAttribute("cx", x);
      dot.setAttribute("cy", y);
      dot.setAttribute("r", r);
      dots.append(dot);
    }
    container.replaceChildren(dots);
  }

  for (const widget of document.querySelectorAll("[data-widget]")) {
    const kind = widget.dataset.widget;
    const input = [...widget.querySelectorAll("[data-input]")];
    const element = (name) => widget.querySelector(`[data-draw="${name}"]`);
    const result = (name, value) => { widget.querySelector(`[data-result="${name}"]`).textContent = value; };
    const place = (target, attrs) => {
      for (const [key, value] of Object.entries(attrs)) target.setAttribute(key, value);
    };
    const setTick = (name, x) => place(element(name), { x1: x, x2: x });

    function update(event) {
      const values = Object.fromEntries(input.map((control) => [
        control.dataset.input,
        control.type === "checkbox" ? control.checked : control.type === "range" ? Number(control.value) : control.value
      ]));
      if (kind === "clearance" && values.low > values.high) {
        const changedLow = event?.target.dataset.input === "low";
        const field = changedLow ? "high" : "low";
        values[field] = changedLow ? values.low : values.high;
        widget.querySelector(`[data-input="${field}"]`).value = values[field];
      }
      const paint = demoValues(kind, values);
      for (const control of input) {
        const output = widget.querySelector(`[data-out="${control.dataset.input}"]`);
        if (output) output.textContent = `${control.value}${control.dataset.unit ? " " + control.dataset.unit : ""}`;
      }
      switch (kind) {
        case "appearance":
          place(element("tool"), { opacity: paint.opacity, transform: `translate(240 119) scale(${paint.scale})` });
          break;
        case "drive":
          place(element("drive-line"), { d: `M${paint.x} 84H340` });
          place(element("drive-start"), { cx: paint.x });
          break;
        case "tangent":
          place(element("tangent-line"), { d: `M118 114H${paint.x} V133` });
          place(element("tangent-touch"), { cx: paint.x });
          break;
        case "search-points":
          widget.querySelectorAll("[data-spot]").forEach((point, i) => point.classList.toggle("on", paint.points[i]));
          result("count", paint.count);
          break;
        case "cast": {
          const dots = [];
          for (let x = 0; x < paint.across; x += 1) {
            for (let y = 0; y < paint.across; y += 1) dots.push([171 + x * paint.spacing, 21 + y * paint.spacing, paint.across > 15 ? 1.25 : 2.2]);
          }
          paintDots(element("dots"), dots);
          result("count", paint.count);
          break;
        }
        case "search-vias":
          widget.querySelectorAll("[data-via]").forEach((point) => {
            if (point.dataset.via === "200") point.setAttribute("cy", paint.outer);
            else if (point.dataset.via === "50") point.setAttribute("cy", paint.near);
            else point.classList.toggle("on", paint.extra);
          });
          break;
        case "interpolation": {
          const drawn = Math.min(60, paint.intervals);
          const dots = Array.from({ length: drawn + 1 }, (_, i) => {
            const t = i / drawn;
            const a = (1 - t) ** 2;
            const b = 2 * (1 - t) * t;
            const c = t ** 2;
            return [a * 31 + b * 174 + c * 450, a * 116 + b * 39 + c * 101, drawn > 32 ? 2.3 : 3.1];
          });
          paintDots(element("samples"), dots);
          result("intervals", paint.intervals);
          result("density", paint.density);
          break;
        }
        case "clearance":
          place(element("amber"), { x: paint.low, width: paint.high - paint.low });
          place(element("green"), { x: paint.high, width: 450 - paint.high });
          setTick("a-mark", paint.approach);
          setTick("n-mark", paint.near);
          result("scaled", paint.scaled);
          break;
        case "stretch":
          setTick("stretch-marker", paint.x);
          result("zone", paint.zone);
          break;
        case "gantry":
          place(element("tcp"), { cx: paint.tcp });
          place(element("carriage"), { transform: `translate(${paint.carriage} 0)` });
          place(element("reach"), { d: `M${paint.carriage + 25} 99L${paint.tcp} 133` });
          break;
        case "rake":
        case "wire-angle":
        case "roll":
          place(element("rotor"), { transform: `rotate(${paint.angle} ${paint.center})` });
          result("angle", paint.label);
          break;
        case "via-compare":
          place(element("solution"), { d: paint.solved ? "M46 111L140 40H340L434 111" : "M46 111L434 111" });
          place(element("via-markers"), { visibility: paint.solved ? "visible" : "hidden" });
          break;
      }
    }

    widget.addEventListener("input", update);
    widget.addEventListener("change", update);
    update();
  }
})(
function demoValues(type, values) {
  switch (type) {
    case "appearance": return { opacity: values.opacity / 100, scale: .55 + values.scale * .105 };
    case "drive": return { x: 340 - values.drive * 4.5 };
    case "tangent": return { x: 118 + values.tangent * 5.2 };
    case "search-points": {
      const corners = [2, 3, 4, 6];
      const points = Array.from({ length: 9 }, (_, i) =>
        values.all || (i === 0 && values.start) || (corners.includes(i) && values.middle) || (i === 8 && values.end));
      return { points, count: points.filter(Boolean).length };
    }
    case "cast": {
      const across = Math.floor(30 / values.step) + 1;
      return { across, count: across ** 2, spacing: values.step * 4.6 };
    }
    case "search-vias": return {
      outer: 145 - values.outer * .47,
      near: 145 - values.near * .73,
      extra: values.extra
    };
    case "interpolation": return {
      intervals: Math.ceil(values.length / values.step),
      density: `${(10 / values.step).toFixed(1)}倍`
    };
    case "clearance": return {
      low: .84 * values.low + 30,
      high: .84 * values.high + 30,
      approach: .84 * values.high * values.approach / 100 + 30,
      near: .84 * values.high * values.near / 100 + 30,
      scaled: `${Number((values.high * values.approach / 100).toFixed(1))} / ${Number((values.high * values.near / 100).toFixed(1))} mm`
    };
    case "stretch": return {
      x: 30 + values.stretch * 4.2,
      zone: values.stretch < 5 || values.stretch > 95 ? "范围之外"
        : values.stretch < 20 || values.stretch > 80 ? "位于扩展区间" : "位于优选区间"
    };
    case "gantry": {
      const tcp = 38 + values.position * 4.08;
      return { tcp, carriage: values.mode === "moving" ? tcp : 215 };
    }
    case "rake": return {
      angle: values.angle, center: "240 128",
      label: `${values.angle}° · ${values.angle < 0 ? "Push" : values.angle > 0 ? "Pull" : "中性推拉角"}`
    };
    case "wire-angle": return { angle: 45 + values.angle, center: "240 128", label: `${45 + values.angle}°` };
    case "roll": return { angle: values.angle, center: "240 89", label: `${values.angle}°` };
    case "via-compare": return { solved: values.mode === "solved" };
    default: throw new Error(`未知互动图 ${type}`);
  }
}
);
