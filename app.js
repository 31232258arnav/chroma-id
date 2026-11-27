(() => {
  const E = window.ColorEngine;
  const STORAGE_KEY = "chromaid_saved_swatches_v1";

  const els = {
    brandSwatch: document.getElementById("brandSwatch"),
    screenPickBtn: document.getElementById("screenPickBtn"),
    cameraBtn: document.getElementById("cameraBtn"),
    themeBtn: document.getElementById("themeBtn"),
    sampleSize: document.getElementById("sampleSize"),
    imageInput: document.getElementById("imageInput"),
    sampleDemoBtn: document.getElementById("sampleDemoBtn"),
    dropzone: document.getElementById("dropzone"),
    canvasStage: document.getElementById("canvasStage"),
    imageCanvas: document.getElementById("imageCanvas"),
    cameraVideo: document.getElementById("cameraVideo"),
    cameraBar: document.getElementById("cameraBar"),
    captureFrameBtn: document.getElementById("captureFrameBtn"),
    stopCameraBtn: document.getElementById("stopCameraBtn"),
    loupe: document.getElementById("loupe"),
    loupeCanvas: document.getElementById("loupeCanvas"),
    loupeLabel: document.getElementById("loupeLabel"),
    emptyState: document.getElementById("emptyState"),
    extractedPalette: document.getElementById("extractedPalette"),
    imageDims: document.getElementById("imageDims"),
    nativePicker: document.getElementById("nativePicker"),
    pickerRing: document.getElementById("pickerRing"),
    manualForm: document.getElementById("manualForm"),
    colorInput: document.getElementById("colorInput"),
    heroSwatch: document.getElementById("heroSwatch"),
    familyBadge: document.getElementById("familyBadge"),
    confidencePill: document.getElementById("confidencePill"),
    colorName: document.getElementById("colorName"),
    colorDesc: document.getElementById("colorDesc"),
    saveSwatchBtn: document.getElementById("saveSwatchBtn"),
    copyHexHeroBtn: document.getElementById("copyHexHeroBtn"),
    nearestList: document.getElementById("nearestList"),
    codesGrid: document.getElementById("codesGrid"),
    contrastGrid: document.getElementById("contrastGrid"),
    harmonies: document.getElementById("harmonies"),
    savedGrid: document.getElementById("savedGrid"),
    exportCssBtn: document.getElementById("exportCssBtn"),
    clearSavedBtn: document.getElementById("clearSavedBtn"),
    toast: document.getElementById("toast")
  };

  const ctx = els.imageCanvas.getContext("2d", { willReadFrequently: true });
  const loupeCtx = els.loupeCanvas.getContext("2d");

  let currentRgb = { r: 59, g: 130, b: 246 };
  let activeStream = null;
  let toastTimer = null;
  let themeIndex = 0;
  const themes = ["dark", "neutral", "light"];

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove("show"), 1800);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied ${text}`);
    } catch {
      showToast(`Copy: ${text}`);
    }
  }

  function updateColor(rgb) {
    currentRgb = {
      r: Math.round(rgb.r),
      g: Math.round(rgb.g),
      b: Math.round(rgb.b)
    };
    const { r, g, b } = currentRgb;
    const hex = E.rgbToHex(r, g, b);
    const hsl = E.rgbToHsl(r, g, b);
    const hsv = E.rgbToHsv(r, g, b);
    const cmyk = E.rgbToCmyk(r, g, b);
    const lab = E.rgbToLab(r, g, b);
    const oklch = E.rgbToOklch(r, g, b);
    const nearest = E.findNearestColors(r, g, b, 6);
    const top = nearest[0];
    const family = E.classifyColorFamily(r, g, b);

    els.brandSwatch.style.background = hex;
    els.heroSwatch.style.background = hex;
    els.pickerRing.style.background = hex;
    els.nativePicker.value = hex;
    els.familyBadge.textContent = family;

    const matchPct = Math.max(0, Math.min(100, Math.round(100 - top.deltaE * 2.1)));
    els.confidencePill.textContent = `${matchPct}% match`;
    els.colorName.textContent = top.name;

    const temp =
      hsl.s < 10 ? "Neutral" : hsl.h >= 75 && hsl.h <= 260 ? "Cool" : "Warm";
    const satDesc = hsl.s < 15 ? "Achromatic" : hsl.s < 40 ? "Muted" : hsl.s > 75 ? "Vivid" : "Balanced";
    els.colorDesc.textContent = `ΔE₀₀ = ${top.deltaE.toFixed(2)} (${top.hex}) · ${temp} · ${satDesc}`;

    renderNearest(nearest);
    renderCodes(hex, { r, g, b }, hsl, hsv, cmyk, lab, oklch);
    renderContrast({ r, g, b }, hex);
    renderHarmonies(hsl);
  }

  function renderNearest(nearest) {
    els.nearestList.innerHTML = "";
    nearest.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nearest-item";
      btn.innerHTML = `
        <span class="nearest-dot" style="background:${item.hex}"></span>
        <span class="nearest-info">
          <span class="nearest-name">${item.name}</span>
          <span class="nearest-delta">${item.hex} · ΔE ${item.deltaE.toFixed(1)}</span>
        </span>
      `;
      btn.addEventListener("click", () => updateColor(item.rgb));
      els.nearestList.appendChild(btn);
    });
  }

  function renderCodes(hex, rgb, hsl, hsv, cmyk, lab, oklch) {
    const entries = [
      ["HEX", hex],
      ["RGB", `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`],
      ["HSL", `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`],
      ["HSV", `hsv(${hsv.h}, ${hsv.s}%, ${hsv.v}%)`],
      ["CMYK", `cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)`],
      ["OKLCH", `oklch(${oklch.L}% ${oklch.C} ${oklch.H})`],
      ["CIELAB", `lab(${lab.L.toFixed(1)} ${lab.a.toFixed(1)} ${lab.b.toFixed(1)})`],
      ["CSS Var", `--color: ${hex};`]
    ];
    els.codesGrid.innerHTML = "";
    entries.forEach(([label, val]) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "code-card";
      card.innerHTML = `
        <span>
          <span class="code-label">${label}</span>
          <span class="code-value">${val}</span>
        </span>
        <span class="copy-tag">Copy</span>
      `;
      card.addEventListener("click", () => copyText(val));
      els.codesGrid.appendChild(card);
    });
  }

  function renderContrast(rgb, hex) {
    const targets = [
      { label: "White Text", rgb: { r: 255, g: 255, b: 255 }, color: "#FFFFFF" },
      { label: "Black Text", rgb: { r: 0, g: 0, b: 0 }, color: "#000000" }
    ];
    els.contrastGrid.innerHTML = "";
    targets.forEach((t) => {
      const ratio = E.contrastRatio(rgb, t.rgb);
      const passAA = ratio >= 4.5;
      const passAAA = ratio >= 7.0;
      const card = document.createElement("div");
      card.className = "contrast-card";
      card.style.background = hex;
      card.style.color = t.color;
      card.innerHTML = `
        <span class="contrast-sample">Aa · ${t.label}</span>
        <span class="contrast-badges">
          <span>${ratio.toFixed(2)}:1</span>
          <span class="pass-tag ${passAA ? "pass-ok" : "pass-fail"}">
            ${passAAA ? "AAA" : passAA ? "AA" : ratio >= 3 ? "AA Large" : "Fail"}
          </span>
        </span>
      `;
      els.contrastGrid.appendChild(card);
    });
  }

  function renderHarmonies(hsl) {
    const groups = [
      ["Complement", [hsl.h, (hsl.h + 180) % 360].map((h) => E.hslToRgb(h, hsl.s, hsl.l))],
      ["Analogous", [-30, 0, 30].map((d) => E.hslToRgb((hsl.h + d + 360) % 360, hsl.s, hsl.l))],
      ["Triadic", [0, 120, 240].map((d) => E.hslToRgb((hsl.h + d) % 360, hsl.s, hsl.l))],
      ["Split Comp", [0, 150, 210].map((d) => E.hslToRgb((hsl.h + d) % 360, hsl.s, hsl.l))],
      ["Tints/Shades", [15, 30, 45, 60, 75, 90].map((l) => E.hslToRgb(hsl.h, hsl.s, l))]
    ];

    els.harmonies.innerHTML = "";
    groups.forEach(([label, list]) => {
      const row = document.createElement("div");
      row.className = "harmony-row";
      const lbl = document.createElement("span");
      lbl.className = "harmony-label";
      lbl.textContent = label;

      const wrap = document.createElement("div");
      wrap.className = "harmony-swatches";
      list.forEach((rgb) => {
        const hex = E.rgbToHex(rgb.r, rgb.g, rgb.b);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mini-swatch";
        btn.style.background = hex;
        btn.title = hex;
        btn.addEventListener("click", () => updateColor(rgb));
        wrap.appendChild(btn);
      });

      row.appendChild(lbl);
      row.appendChild(wrap);
      els.harmonies.appendChild(row);
    });
  }

  // Image loading & dominant palette extraction
  function loadDrawableToCanvas(source, width, height) {
    stopCamera();
    const maxDim = 1400;
    const scale = Math.min(1, maxDim / Math.max(width, height));
    const w = Math.max(1, Math.round(width * scale));
    const h = Math.max(1, Math.round(height * scale));

    els.imageCanvas.width = w;
    els.imageCanvas.height = h;
    ctx.drawImage(source, 0, 0, w, h);

    els.imageCanvas.classList.add("active");
    els.emptyState.hidden = true;
    els.imageDims.textContent = `${width} × ${height}`;

    extractDominantPalette(w, h);
  }

  function loadImageFile(file) {
    if (!file || !file.type.startsWith("image/")) {
      showToast("Please select a valid image file.");
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      loadDrawableToCanvas(img, img.naturalWidth, img.naturalHeight);
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      showToast("Failed to decode image.");
    };
    img.src = url;
  }

  function extractDominantPalette(w, h) {
    const imgData = ctx.getImageData(0, 0, w, h).data;
    const buckets = new Map();
    const step = Math.max(1, Math.floor((w * h) / 14000));

    for (let i = 0; i < imgData.length; i += 4 * step) {
      if (imgData[i + 3] < 128) continue;
      const r = imgData[i] >> 4;
      const g = imgData[i + 1] >> 4;
      const b = imgData[i + 2] >> 4;
      const key = (r << 8) | (g << 4) | b;
      const prev = buckets.get(key);
      if (prev) {
        prev.r += imgData[i];
        prev.g += imgData[i + 1];
        prev.b += imgData[i + 2];
        prev.count += 1;
      } else {
        buckets.set(key, { r: imgData[i], g: imgData[i + 1], b: imgData[i + 2], count: 1 });
      }
    }

    const sorted = [...buckets.values()].sort((a, b) => b.count - a.count);
    const chosen = [];
    for (const b of sorted) {
      const rgb = {
        r: Math.round(b.r / b.count),
        g: Math.round(b.g / b.count),
        b: Math.round(b.b / b.count)
      };
      const tooClose = chosen.some(
        (c) => Math.hypot(c.r - rgb.r, c.g - rgb.g, c.b - rgb.b) < 36
      );
      if (!tooClose) chosen.push(rgb);
      if (chosen.length >= 7) break;
    }

    els.extractedPalette.innerHTML = "";
    chosen.forEach((rgb) => {
      const hex = E.rgbToHex(rgb.r, rgb.g, rgb.b);
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chip-swatch";
      chip.innerHTML = `<span class="chip-dot" style="background:${hex}"></span><span>${hex}</span>`;
      chip.addEventListener("click", () => updateColor(rgb));
      els.extractedPalette.appendChild(chip);
    });

    if (chosen[0]) updateColor(chosen[0]);
  }

  function sampleCanvasAt(clientX, clientY, commit) {
    const rect = els.imageCanvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = Math.floor(((clientX - rect.left) / rect.width) * els.imageCanvas.width);
    const y = Math.floor(((clientY - rect.top) / rect.height) * els.imageCanvas.height);

    if (x < 0 || y < 0 || x >= els.imageCanvas.width || y >= els.imageCanvas.height) {
      els.loupe.hidden = true;
      return;
    }

    const size = Number(els.sampleSize.value);
    const half = Math.floor(size / 2);
    const sx = Math.max(0, x - half);
    const sy = Math.max(0, y - half);
    const sw = Math.min(els.imageCanvas.width - sx, size);
    const sh = Math.min(els.imageCanvas.height - sy, size);

    const data = ctx.getImageData(sx, sy, sw, sh).data;
    let r = 0, g = 0, b = 0, count = 0;
    for (let i = 0; i < data.length; i += 4) {
      r += data[i];
      g += data[i + 1];
      b += data[i + 2];
      count++;
    }
    const avg = { r: r / count, g: g / count, b: b / count };
    const hex = E.rgbToHex(avg.r, avg.g, avg.b);

    // Draw zoomed loupe
    const stageRect = els.canvasStage.getBoundingClientRect();
    els.loupe.hidden = false;
    els.loupe.style.left = `${clientX - stageRect.left}px`;
    els.loupe.style.top = `${clientY - stageRect.top}px`;
    els.loupeLabel.textContent = hex;

    loupeCtx.imageSmoothingEnabled = false;
    loupeCtx.clearRect(0, 0, 110, 110);
    const zoomSpan = 15;
    loupeCtx.drawImage(
      els.imageCanvas,
      x - Math.floor(zoomSpan / 2),
      y - Math.floor(zoomSpan / 2),
      zoomSpan,
      zoomSpan,
      0,
      0,
      110,
      110
    );
    loupeCtx.strokeStyle = "rgba(255,255,255,0.9)";
    loupeCtx.lineWidth = 1.5;
    loupeCtx.strokeRect(51, 51, 8, 8);

    if (commit) updateColor(avg);
  }

  // Demo generated spectrum/scene image
  function renderDemoScene() {
    const off = document.createElement("canvas");
    off.width = 760;
    off.height = 460;
    const c = off.getContext("2d");

    const sky = c.createLinearGradient(0, 0, 0, 260);
    sky.addColorStop(0, "#102a43");
    sky.addColorStop(0.55, "#2b6cb0");
    sky.addColorStop(1, "#fbd38d");
    c.fillStyle = sky;
    c.fillRect(0, 0, 760, 460);

    // Sun
    c.fillStyle = "#ffbf00";
    c.beginPath();
    c.arc(570, 145, 52, 0, Math.PI * 2);
    c.fill();

    // Terracotta mountains & sage valley
    c.fillStyle = "#9c4221";
    c.beginPath();
    c.moveTo(0, 300);
    c.lineTo(180, 185);
    c.lineTo(360, 290);
    c.lineTo(540, 200);
    c.lineTo(760, 310);
    c.lineTo(760, 460);
    c.lineTo(0, 460);
    c.closePath();
    c.fill();

    c.fillStyle = "#2f855a";
    c.beginPath();
    c.moveTo(0, 350);
    c.quadraticCurveTo(380, 285, 760, 360);
    c.lineTo(760, 460);
    c.lineTo(0, 460);
    c.closePath();
    c.fill();

    // Color calibration bar
    const patches = ["#DC143C", "#FF7F50", "#FFD700", "#50C878", "#007BA7", "#6A5ACD", "#DE3163"];
    patches.forEach((hex, idx) => {
      c.fillStyle = hex;
      c.fillRect(36 + idx * 98, 385, 86, 46);
    });

    loadDrawableToCanvas(off, off.width, off.height);
  }

  // Camera
  async function startCamera() {
    if (!navigator.mediaDevices?.getUserMedia) {
      showToast("Camera API unavailable in this browser.");
      return;
    }
    try {
      stopCamera();
      activeStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" }
      });
      els.cameraVideo.srcObject = activeStream;
      els.cameraVideo.hidden = false;
      els.cameraBar.hidden = false;
      els.imageCanvas.classList.remove("active");
      els.emptyState.hidden = true;
      els.loupe.hidden = true;
    } catch {
      showToast("Camera permission denied or unavailable.");
    }
  }

  function stopCamera() {
    if (activeStream) {
      activeStream.getTracks().forEach((t) => t.stop());
      activeStream = null;
    }
    els.cameraVideo.srcObject = null;
    els.cameraVideo.hidden = true;
    els.cameraBar.hidden = true;
  }

  // Saved swatches
  function loadSaved() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function renderSaved() {
    const items = loadSaved();
    els.savedGrid.innerHTML = "";
    if (!items.length) {
      els.savedGrid.innerHTML = `<span class="saved-empty">No pinned colors yet.</span>`;
      return;
    }
    items.forEach((hex) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chip-swatch";
      chip.innerHTML = `<span class="chip-dot" style="background:${hex}"></span><span>${hex}</span>`;
      chip.addEventListener("click", () => {
        const rgb = E.hexToRgb(hex);
        if (rgb) updateColor(rgb);
      });
      els.savedGrid.appendChild(chip);
    });
  }

  // Event bindings
  els.imageCanvas.addEventListener("pointermove", (e) => sampleCanvasAt(e.clientX, e.clientY, false));
  els.imageCanvas.addEventListener("pointerdown", (e) => sampleCanvasAt(e.clientX, e.clientY, true));
  els.imageCanvas.addEventListener("pointerleave", () => {
    els.loupe.hidden = true;
  });

  els.imageInput.addEventListener("change", (e) => {
    if (e.target.files[0]) loadImageFile(e.target.files[0]);
  });

  els.dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    els.dropzone.classList.add("drag-over");
  });
  els.dropzone.addEventListener("dragleave", () => els.dropzone.classList.remove("drag-over"));
  els.dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    els.dropzone.classList.remove("drag-over");
    if (e.dataTransfer.files[0]) loadImageFile(e.dataTransfer.files[0]);
  });

  window.addEventListener("paste", (e) => {
    const item = [...(e.clipboardData?.items || [])].find((i) => i.type.startsWith("image/"));
    if (item) loadImageFile(item.getAsFile());
  });

  els.sampleDemoBtn.addEventListener("click", renderDemoScene);
  els.cameraBtn.addEventListener("click", startCamera);
  els.stopCameraBtn.addEventListener("click", () => {
    stopCamera();
    if (!els.imageCanvas.classList.contains("active")) els.emptyState.hidden = false;
  });
  els.captureFrameBtn.addEventListener("click", () => {
    if (!els.cameraVideo.videoWidth) return;
    loadDrawableToCanvas(els.cameraVideo, els.cameraVideo.videoWidth, els.cameraVideo.videoHeight);
  });

  if (!("EyeDropper" in window)) {
    els.screenPickBtn.title = "EyeDropper API requires Chrome/Edge on desktop";
  }
  els.screenPickBtn.addEventListener("click", async () => {
    if (!("EyeDropper" in window)) {
      showToast("Screen EyeDropper is supported in Chrome & Edge.");
      return;
    }
    try {
      const dropper = new window.EyeDropper();
      const res = await dropper.open();
      const rgb = E.hexToRgb(res.sRGBHex);
      if (rgb) updateColor(rgb);
    } catch {
      // cancelled
    }
  });

  els.themeBtn.addEventListener("click", () => {
    themeIndex = (themeIndex + 1) % themes.length;
    const t = themes[themeIndex];
    document.body.setAttribute("data-theme", t);
    els.themeBtn.textContent = `Theme: ${t.charAt(0).toUpperCase() + t.slice(1)}`;
  });

  els.nativePicker.addEventListener("input", (e) => {
    const rgb = E.hexToRgb(e.target.value);
    if (rgb) updateColor(rgb);
  });

  els.manualForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const parsed = E.parseColorInput(els.colorInput.value);
    if (!parsed) {
      showToast("Unrecognized color. Try #4F46E5, rgb(79,70,229), or 'cerulean'.");
      return;
    }
    updateColor(parsed);
  });

  els.saveSwatchBtn.addEventListener("click", () => {
    const hex = E.rgbToHex(currentRgb.r, currentRgb.g, currentRgb.b);
    const items = loadSaved();
    if (!items.includes(hex)) {
      items.unshift(hex);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, 24)));
      renderSaved();
      showToast(`Pinned ${hex}`);
    }
  });

  els.copyHexHeroBtn.addEventListener("click", () => {
    copyText(E.rgbToHex(currentRgb.r, currentRgb.g, currentRgb.b));
  });

  els.exportCssBtn.addEventListener("click", () => {
    const items = loadSaved();
    if (!items.length) {
      showToast("Pin at least one color first.");
      return;
    }
    const css = `:root {\n${items.map((h, i) => `  --swatch-${i + 1}: ${h};`).join("\n")}\n}`;
    copyText(css);
  });

  els.clearSavedBtn.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    renderSaved();
    showToast("Cleared pinned palette");
  });

  // Init
  renderSaved();
  renderDemoScene();
})();
