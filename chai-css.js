/**
 * ☕ ChaiCSS — A Lightweight Utility-First CSS Engine
 * Scans the DOM for `chai-*` classes and applies inline styles.
 */

(function (global) {
  "use strict";

  // ─── SPACING SCALE (1 unit = 4px) ────────────────────────────────────────
  const SPACING = (n) => `${parseInt(n) * 4}px`;

  // ─── COLOR PALETTE ────────────────────────────────────────────────────────
  const COLORS = {
    red: "#ef4444",
    orange: "#f97316",
    amber: "#f59e0b",
    yellow: "#eab308",
    lime: "#84cc16",
    green: "#22c55e",
    teal: "#14b8a6",
    cyan: "#06b6d4",
    blue: "#3b82f6",
    indigo: "#6366f1",
    violet: "#8b5cf6",
    purple: "#a855f7",
    pink: "#ec4899",
    rose: "#f43f5e",
    white: "#ffffff",
    black: "#000000",
    gray: "#6b7280",
    slate: "#64748b",
    transparent: "transparent",
  };

  // Color shades: chai-bg-red-500
  const COLOR_SHADES = {
    50: "f8fafc",
    100: "f1f5f9",
    200: "e2e8f0",
    300: "cbd5e1",
    400: "94a3b8",
    500: "64748b",
    600: "475569",
    700: "334155",
    800: "1e293b",
    900: "0f172a",
  };

  // Extended color shades per hue
  const SHADE_MAP = {
    red:    ["fef2f2","fee2e2","fecaca","fca5a5","f87171","ef4444","dc2626","b91c1c","991b1b","7f1d1d"],
    orange: ["fff7ed","ffedd5","fed7aa","fdba74","fb923c","f97316","ea580c","c2410c","9a3412","7c2d12"],
    amber:  ["fffbeb","fef3c7","fde68a","fcd34d","fbbf24","f59e0b","d97706","b45309","92400e","78350f"],
    yellow: ["fefce8","fef9c3","fef08a","fde047","facc15","eab308","ca8a04","a16207","854d0e","713f12"],
    lime:   ["f7fee7","ecfccb","d9f99d","bef264","a3e635","84cc16","65a30d","4d7c0f","3f6212","365314"],
    green:  ["f0fdf4","dcfce7","bbf7d0","86efac","4ade80","22c55e","16a34a","15803d","166534","14532d"],
    teal:   ["f0fdfa","ccfbf1","99f6e4","5eead4","2dd4bf","14b8a6","0d9488","0f766e","115e59","134e4a"],
    cyan:   ["ecfeff","cffafe","a5f3fc","67e8f9","22d3ee","06b6d4","0891b2","0e7490","155e75","164e63"],
    blue:   ["eff6ff","dbeafe","bfdbfe","93c5fd","60a5fa","3b82f6","2563eb","1d4ed8","1e40af","1e3a8a"],
    indigo: ["eef2ff","e0e7ff","c7d2fe","a5b4fc","818cf8","6366f1","4f46e5","4338ca","3730a3","312e81"],
    violet: ["f5f3ff","ede9fe","ddd6fe","c4b5fd","a78bfa","8b5cf6","7c3aed","6d28d9","5b21b6","4c1d95"],
    purple: ["faf5ff","f3e8ff","e9d5ff","d8b4fe","c084fc","a855f7","9333ea","7e22ce","6b21a8","581c87"],
    pink:   ["fdf2f8","fce7f3","fbcfe8","f9a8d4","f472b6","ec4899","db2777","be185d","9d174d","831843"],
    rose:   ["fff1f2","ffe4e6","fecdd3","fda4af","fb7185","f43f5e","e11d48","be123c","9f1239","881337"],
    gray:   ["f9fafb","f3f4f6","e5e7eb","d1d5db","9ca3af","6b7280","4b5563","374151","1f2937","111827"],
    slate:  ["f8fafc","f1f5f9","e2e8f0","cbd5e1","94a3b8","64748b","475569","334155","1e293b","0f172a"],
  };

  function resolveColor(parts) {
    // chai-bg-red → red
    // chai-bg-red-500 → shade 500 of red
    if (parts.length === 1) {
      return COLORS[parts[0]] || parts[0];
    }
    const [hue, shade] = parts;
    const shades = SHADE_MAP[hue];
    const shadeKeys = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
    if (shades && shade) {
      const idx = shadeKeys.indexOf(parseInt(shade));
      if (idx !== -1) return `#${shades[idx]}`;
    }
    return COLORS[hue] || hue;
  }

  // ─── FONT SIZE SCALE ──────────────────────────────────────────────────────
  const FONT_SIZES = {
    xs: "0.75rem",
    sm: "0.875rem",
    base: "1rem",
    lg: "1.125rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
    "3xl": "1.875rem",
    "4xl": "2.25rem",
    "5xl": "3rem",
    "6xl": "3.75rem",
  };

  // ─── BORDER RADIUS SCALE ─────────────────────────────────────────────────
  const RADIUS = {
    none: "0",
    sm: "0.125rem",
    md: "0.375rem",
    lg: "0.5rem",
    xl: "0.75rem",
    "2xl": "1rem",
    "3xl": "1.5rem",
    full: "9999px",
  };

  // ─── SHADOW SCALE ─────────────────────────────────────────────────────────
  const SHADOWS = {
    sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    xl: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "2xl": "0 25px 50px -12px rgb(0 0 0 / 0.25)",
    none: "none",
  };

  // ─── OPACITY SCALE ────────────────────────────────────────────────────────
  const OPACITY_VALUES = {
    0: "0", 5: "0.05", 10: "0.1", 20: "0.2", 25: "0.25",
    30: "0.3", 40: "0.4", 50: "0.5", 60: "0.6",
    70: "0.7", 75: "0.75", 80: "0.8", 90: "0.9", 95: "0.95", 100: "1",
  };

  // ─── PARSER ───────────────────────────────────────────────────────────────
  function parseClass(cls) {
    // Remove "chai-" prefix
    const raw = cls.slice(5);
    const styles = {};

    // ── DISPLAY ──────────────────────────────────────────────────────────
    const displayMap = {
      block: "block", inline: "inline", "inline-block": "inline-block",
      flex: "flex", "inline-flex": "inline-flex",
      grid: "grid", "inline-grid": "inline-grid", hidden: "none",
    };
    if (displayMap[raw] !== undefined) {
      styles.display = displayMap[raw];
      return styles;
    }

    // ── FLEX UTILITIES ────────────────────────────────────────────────────
    if (raw === "flex-row")    { styles.flexDirection = "row"; return styles; }
    if (raw === "flex-col")    { styles.flexDirection = "column"; return styles; }
    if (raw === "flex-wrap")   { styles.flexWrap = "wrap"; return styles; }
    if (raw === "flex-nowrap") { styles.flexWrap = "nowrap"; return styles; }
    if (raw === "flex-1")      { styles.flex = "1 1 0%"; return styles; }
    if (raw === "flex-auto")   { styles.flex = "1 1 auto"; return styles; }
    if (raw === "flex-none")   { styles.flex = "none"; return styles; }
    if (raw === "items-start")   { styles.alignItems = "flex-start"; return styles; }
    if (raw === "items-end")     { styles.alignItems = "flex-end"; return styles; }
    if (raw === "items-center")  { styles.alignItems = "center"; return styles; }
    if (raw === "items-stretch") { styles.alignItems = "stretch"; return styles; }
    if (raw === "justify-start")   { styles.justifyContent = "flex-start"; return styles; }
    if (raw === "justify-end")     { styles.justifyContent = "flex-end"; return styles; }
    if (raw === "justify-center")  { styles.justifyContent = "center"; return styles; }
    if (raw === "justify-between") { styles.justifyContent = "space-between"; return styles; }
    if (raw === "justify-around")  { styles.justifyContent = "space-around"; return styles; }
    if (raw === "justify-evenly")  { styles.justifyContent = "space-evenly"; return styles; }

    // ── POSITION ─────────────────────────────────────────────────────────
    const posMap = { static: "static", relative: "relative", absolute: "absolute", fixed: "fixed", sticky: "sticky" };
    if (posMap[raw]) { styles.position = posMap[raw]; return styles; }

    // ── OVERFLOW ─────────────────────────────────────────────────────────
    if (raw === "overflow-hidden") { styles.overflow = "hidden"; return styles; }
    if (raw === "overflow-auto")   { styles.overflow = "auto"; return styles; }
    if (raw === "overflow-scroll") { styles.overflow = "scroll"; return styles; }
    if (raw === "overflow-visible"){ styles.overflow = "visible"; return styles; }

    // ── CURSOR ───────────────────────────────────────────────────────────
    if (raw === "cursor-pointer")  { styles.cursor = "pointer"; return styles; }
    if (raw === "cursor-default")  { styles.cursor = "default"; return styles; }
    if (raw === "cursor-not-allowed") { styles.cursor = "not-allowed"; return styles; }

    // Tokenize: split on first segment for property detection
    const parts = raw.split("-");
    const head = parts[0];
    const tail = parts.slice(1).join("-");
    const tailParts = parts.slice(1);

    // ── PADDING ───────────────────────────────────────────────────────────
    if (head === "p"  && tail) { styles.padding = SPACING(tail); return styles; }
    if (head === "px" && tail) { styles.paddingLeft = styles.paddingRight = SPACING(tail); return styles; }
    if (head === "py" && tail) { styles.paddingTop = styles.paddingBottom = SPACING(tail); return styles; }
    if (head === "pt" && tail) { styles.paddingTop = SPACING(tail); return styles; }
    if (head === "pr" && tail) { styles.paddingRight = SPACING(tail); return styles; }
    if (head === "pb" && tail) { styles.paddingBottom = SPACING(tail); return styles; }
    if (head === "pl" && tail) { styles.paddingLeft = SPACING(tail); return styles; }

    // ── MARGIN ────────────────────────────────────────────────────────────
    if (head === "m"  && tail) { styles.margin = tail === "auto" ? "auto" : SPACING(tail); return styles; }
    if (head === "mx" && tail) { const v = tail === "auto" ? "auto" : SPACING(tail); styles.marginLeft = styles.marginRight = v; return styles; }
    if (head === "my" && tail) { styles.marginTop = styles.marginBottom = SPACING(tail); return styles; }
    if (head === "mt" && tail) { styles.marginTop = tail === "auto" ? "auto" : SPACING(tail); return styles; }
    if (head === "mr" && tail) { styles.marginRight = tail === "auto" ? "auto" : SPACING(tail); return styles; }
    if (head === "mb" && tail) { styles.marginBottom = tail === "auto" ? "auto" : SPACING(tail); return styles; }
    if (head === "ml" && tail) { styles.marginLeft = tail === "auto" ? "auto" : SPACING(tail); return styles; }

    // ── GAP ───────────────────────────────────────────────────────────────
    if (head === "gap"   && tail) { styles.gap = SPACING(tail); return styles; }
    if (raw.startsWith("gap-x-")) { styles.columnGap = SPACING(raw.slice(6)); return styles; }
    if (raw.startsWith("gap-y-")) { styles.rowGap = SPACING(raw.slice(6)); return styles; }

    // ── WIDTH / HEIGHT ────────────────────────────────────────────────────
    const sizeMap = { full: "100%", screen: "100vw", auto: "auto", fit: "fit-content", min: "min-content", max: "max-content" };
    if (head === "w" && tail) {
      styles.width = sizeMap[tail] || (tail.includes("/") ? fractionToPercent(tail) : isNaN(tail) ? tail : SPACING(tail));
      return styles;
    }
    if (head === "h" && tail) {
      const hMap = { ...sizeMap, screen: "100vh" };
      styles.height = hMap[tail] || (isNaN(tail) ? tail : SPACING(tail));
      return styles;
    }
    if (raw === "min-w-full")    { styles.minWidth = "100%"; return styles; }
    if (raw === "max-w-full")    { styles.maxWidth = "100%"; return styles; }
    if (raw === "min-h-screen")  { styles.minHeight = "100vh"; return styles; }
    if (raw === "max-h-screen")  { styles.maxHeight = "100vh"; return styles; }

    // ── BACKGROUND COLOR ──────────────────────────────────────────────────
    if (head === "bg") {
      styles.backgroundColor = resolveColor(tailParts);
      return styles;
    }

    // ── TEXT COLOR ────────────────────────────────────────────────────────
    if (head === "text") {
      // font sizes
      if (FONT_SIZES[tail]) { styles.fontSize = FONT_SIZES[tail]; return styles; }
      // alignment
      const alignMap = { left: "left", center: "center", right: "right", justify: "justify" };
      if (alignMap[tail]) { styles.textAlign = alignMap[tail]; return styles; }
      // color
      styles.color = resolveColor(tailParts);
      return styles;
    }

    // ── FONT ──────────────────────────────────────────────────────────────
    if (head === "font") {
      const weightMap = { thin: 100, extralight: 200, light: 300, normal: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800, black: 900 };
      if (weightMap[tail] !== undefined) { styles.fontWeight = weightMap[tail]; return styles; }
      if (tail === "italic")  { styles.fontStyle = "italic"; return styles; }
      if (tail === "normal")  { styles.fontStyle = "normal"; return styles; }
      if (!isNaN(tail))       { styles.fontWeight = tail; return styles; }
    }

    // ── LINE HEIGHT ───────────────────────────────────────────────────────
    if (head === "leading") {
      const lineHeightMap = { none: 1, tight: 1.25, snug: 1.375, normal: 1.5, relaxed: 1.625, loose: 2 };
      styles.lineHeight = lineHeightMap[tail] !== undefined ? lineHeightMap[tail] : tail;
      return styles;
    }

    // ── LETTER SPACING ────────────────────────────────────────────────────
    if (head === "tracking") {
      const lsMap = { tighter: "-0.05em", tight: "-0.025em", normal: "0em", wide: "0.025em", wider: "0.05em", widest: "0.1em" };
      if (lsMap[tail]) { styles.letterSpacing = lsMap[tail]; return styles; }
    }

    // ── TEXT DECORATION ───────────────────────────────────────────────────
    if (raw === "underline")    { styles.textDecoration = "underline"; return styles; }
    if (raw === "line-through") { styles.textDecoration = "line-through"; return styles; }
    if (raw === "no-underline") { styles.textDecoration = "none"; return styles; }
    if (raw === "uppercase")    { styles.textTransform = "uppercase"; return styles; }
    if (raw === "lowercase")    { styles.textTransform = "lowercase"; return styles; }
    if (raw === "capitalize")   { styles.textTransform = "capitalize"; return styles; }
    if (raw === "truncate")     { styles.overflow = "hidden"; styles.textOverflow = "ellipsis"; styles.whiteSpace = "nowrap"; return styles; }

    // ── BORDER ────────────────────────────────────────────────────────────
    if (raw === "border")        { styles.border = "1px solid #e5e7eb"; return styles; }
    if (raw === "border-0")      { styles.border = "none"; return styles; }
    if (raw === "border-2")      { styles.borderWidth = "2px"; styles.borderStyle = "solid"; return styles; }
    if (raw === "border-4")      { styles.borderWidth = "4px"; styles.borderStyle = "solid"; return styles; }
    if (raw === "border-8")      { styles.borderWidth = "8px"; styles.borderStyle = "solid"; return styles; }
    if (raw === "border-dashed") { styles.borderStyle = "dashed"; return styles; }
    if (raw === "border-dotted") { styles.borderStyle = "dotted"; return styles; }
    if (raw === "border-solid")  { styles.borderStyle = "solid"; return styles; }
    if (head === "border" && tailParts.length) {
      const sides = { t: "Top", r: "Right", b: "Bottom", l: "Left" };
      if (sides[tailParts[0]] && !tailParts[1]) {
        styles[`border${sides[tailParts[0]]}`] = "1px solid #e5e7eb";
        return styles;
      }
      // border color: chai-border-red or chai-border-red-500
      styles.borderColor = resolveColor(tailParts);
      styles.borderStyle = styles.borderStyle || "solid";
      return styles;
    }

    // ── BORDER RADIUS ─────────────────────────────────────────────────────
    if (raw === "rounded") { styles.borderRadius = RADIUS.md; return styles; }
    if (head === "rounded") {
      if (RADIUS[tail]) { styles.borderRadius = RADIUS[tail]; return styles; }
      const cornerMap = { tl: "borderTopLeftRadius", tr: "borderTopRightRadius", bl: "borderBottomLeftRadius", br: "borderBottomRightRadius" };
      const [corner, size] = tailParts;
      if (cornerMap[corner]) {
        styles[cornerMap[corner]] = RADIUS[size] || RADIUS.md;
        return styles;
      }
    }

    // ── SHADOW ────────────────────────────────────────────────────────────
    if (raw === "shadow") { styles.boxShadow = SHADOWS.md; return styles; }
    if (head === "shadow" && SHADOWS[tail]) { styles.boxShadow = SHADOWS[tail]; return styles; }

    // ── OPACITY ───────────────────────────────────────────────────────────
    if (head === "opacity" && OPACITY_VALUES[tail] !== undefined) {
      styles.opacity = OPACITY_VALUES[tail];
      return styles;
    }

    // ── Z-INDEX ───────────────────────────────────────────────────────────
    if (head === "z" && tail) { styles.zIndex = isNaN(tail) ? "auto" : parseInt(tail); return styles; }

    // ── INSET / POSITIONING ──────────────────────────────────────────────
    if (head === "top"    && tail) { styles.top    = isNaN(tail) ? tail : SPACING(tail); return styles; }
    if (head === "right"  && tail) { styles.right  = isNaN(tail) ? tail : SPACING(tail); return styles; }
    if (head === "bottom" && tail) { styles.bottom = isNaN(tail) ? tail : SPACING(tail); return styles; }
    if (head === "left"   && tail) { styles.left   = isNaN(tail) ? tail : SPACING(tail); return styles; }

    // ── GRID ─────────────────────────────────────────────────────────────
    if (raw.startsWith("grid-cols-")) {
      const n = raw.slice(10);
      styles.gridTemplateColumns = n === "none" ? "none" : `repeat(${n}, minmax(0, 1fr))`;
      return styles;
    }
    if (raw.startsWith("grid-rows-")) {
      const n = raw.slice(10);
      styles.gridTemplateRows = `repeat(${n}, minmax(0, 1fr))`;
      return styles;
    }
    if (raw.startsWith("col-span-")) { styles.gridColumn = `span ${raw.slice(9)} / span ${raw.slice(9)}`; return styles; }
    if (raw.startsWith("row-span-")) { styles.gridRow    = `span ${raw.slice(9)} / span ${raw.slice(9)}`; return styles; }

    // ── OBJECT FIT ────────────────────────────────────────────────────────
    if (raw === "object-cover")   { styles.objectFit = "cover"; return styles; }
    if (raw === "object-contain") { styles.objectFit = "contain"; return styles; }
    if (raw === "object-fill")    { styles.objectFit = "fill"; return styles; }

    // ── WHITESPACE ───────────────────────────────────────────────────────
    if (raw === "whitespace-nowrap")  { styles.whiteSpace = "nowrap"; return styles; }
    if (raw === "whitespace-normal")  { styles.whiteSpace = "normal"; return styles; }
    if (raw === "whitespace-pre")     { styles.whiteSpace = "pre"; return styles; }
    if (raw === "whitespace-pre-wrap"){ styles.whiteSpace = "pre-wrap"; return styles; }

    // ── POINTER EVENTS ───────────────────────────────────────────────────
    if (raw === "pointer-events-none") { styles.pointerEvents = "none"; return styles; }
    if (raw === "pointer-events-auto") { styles.pointerEvents = "auto"; return styles; }

    // ── USER SELECT ──────────────────────────────────────────────────────
    if (raw === "select-none") { styles.userSelect = "none"; return styles; }
    if (raw === "select-text") { styles.userSelect = "text"; return styles; }
    if (raw === "select-all")  { styles.userSelect = "all"; return styles; }

    return null; // unknown class
  }

  // Helper: fraction to percentage, e.g. "1/2" → "50%"
  function fractionToPercent(str) {
    const [num, den] = str.split("/").map(Number);
    if (den === 0) return "0%";
    return `${(num / den) * 100}%`;
  }

  // ─── CORE ENGINE ──────────────────────────────────────────────────────────
  function apply(root) {
    root = root || document;
    const elements = root.querySelectorAll("[class]");
    let applied = 0;
    let skipped = 0;

    elements.forEach((el) => {
      const chaiClasses = Array.from(el.classList).filter((c) => c.startsWith("chai-"));
      chaiClasses.forEach((cls) => {
        const styles = parseClass(cls);
        if (styles) {
          Object.assign(el.style, styles);
          el.classList.remove(cls);
          applied++;
        } else {
          skipped++;
          if (ChaiCSS.debug) {
            console.warn(`[ChaiCSS] Unknown class: "${cls}"`);
          }
        }
      });
    });

    if (ChaiCSS.debug) {
      console.log(`[ChaiCSS] Applied: ${applied} | Unknown: ${skipped}`);
    }
    return { applied, skipped };
  }

  // ─── PUBLIC API ───────────────────────────────────────────────────────────
  const ChaiCSS = {
    version: "1.0.0",
    debug: false,

    /** Apply styles to entire document or a root element */
    apply,

    /** Watch for dynamic DOM changes and apply chai-* classes automatically */
    observe(root) {
      root = root || document.body;
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((m) => {
          m.addedNodes.forEach((node) => {
            if (node.nodeType === 1) {
              apply(node);
              // also process the node itself
              const chaiClasses = Array.from(node.classList || []).filter((c) => c.startsWith("chai-"));
              chaiClasses.forEach((cls) => {
                const styles = parseClass(cls);
                if (styles) {
                  Object.assign(node.style, styles);
                  node.classList.remove(cls);
                }
              });
            }
          });
        });
      });
      observer.observe(root, { childList: true, subtree: true });
      return observer;
    },

    /** Parse a single class name and return the style object */
    parse: parseClass,

    /** Manually apply chai-* classes to a specific element */
    applyTo(el) {
      if (!el || !el.classList) return;
      const chaiClasses = Array.from(el.classList).filter((c) => c.startsWith("chai-"));
      chaiClasses.forEach((cls) => {
        const styles = parseClass(cls);
        if (styles) {
          Object.assign(el.style, styles);
          el.classList.remove(cls);
        }
      });
    },

    /** Get all supported utilities (for tooling/intellisense) */
    getUtilities() {
      return {
        spacing: ["p", "px", "py", "pt", "pr", "pb", "pl", "m", "mx", "my", "mt", "mr", "mb", "ml", "gap"],
        colors: Object.keys(COLORS),
        fontSizes: Object.keys(FONT_SIZES),
        radius: Object.keys(RADIUS),
        shadows: Object.keys(SHADOWS),
      };
    },
  };

  // Auto-apply on DOMContentLoaded
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => apply());
  } else {
    apply();
  }

  // Expose globally
  global.ChaiCSS = ChaiCSS;

})(window);
