/* Curated perceptual color dataset + CIEDE2000 & color-space conversions */

const NAMED_COLORS = [
  // Neutrals & Blacks / Whites
  ["Black", "#000000"], ["Obsidian", "#0B0C10"], ["Charcoal", "#36454F"], ["Jet", "#343434"],
  ["Onyx", "#353839"], ["Graphite", "#41424C"], ["Slate Gray", "#708090"], ["Light Slate Gray", "#778899"],
  ["Dim Gray", "#696969"], ["Gray", "#808080"], ["Dark Gray", "#A9A9A9"], ["Silver", "#C0C0C0"],
  ["Ash Gray", "#B2BEB5"], ["Light Gray", "#D3D3D3"], ["Gainsboro", "#DCDCDC"], ["Platinum", "#E5E4E2"],
  ["White Smoke", "#F5F5F5"], ["Snow", "#FFFAFA"], ["Ivory", "#FFFFF0"], ["Alabaster", "#EDEAE0"],
  ["Bone", "#E3DAC9"], ["Off White", "#FAF9F6"], ["White", "#FFFFFF"],

  // Reds & Crimsons
  ["Maroon", "#800000"], ["Dark Red", "#8B0000"], ["Burgundy", "#800020"], ["Oxblood", "#4A0000"],
  ["Wine", "#722F37"], ["Garnet", "#733635"], ["Carmine", "#960018"], ["Ruby", "#E0115F"],
  ["Crimson", "#DC143C"], ["Firebrick", "#B22222"], ["Cardinal", "#C41E3A"], ["Scarlet", "#FF2400"],
  ["Vermilion", "#E34234"], ["Red", "#FF0000"], ["Cherry", "#DE3163"], ["Indian Red", "#CD5C5C"],
  ["Coral Red", "#FF4040"], ["Salmon", "#FA8072"], ["Light Coral", "#F08080"], ["Dark Salmon", "#E9967A"],
  ["Rosewood", "#65000B"], ["Brick Red", "#CB4154"], ["Strawberry", "#FC5A8D"], ["Tomato", "#FF6347"],

  // Oranges & Terracottas
  ["Orange Red", "#FF4500"], ["Tangerine", "#F28500"], ["Dark Orange", "#FF8C00"], ["Orange", "#FFA500"],
  ["Burnt Orange", "#CC5500"], ["Rust", "#B7410E"], ["Terracotta", "#E2725B"], ["Persimmon", "#EC5800"],
  ["Pumpkin", "#FF7518"], ["Coral", "#FF7F50"], ["Apricot", "#FBCEB1"], ["Peach", "#FFE5B4"],
  ["Melon", "#FDBCB4"], ["Amber", "#FFBF00"], ["Marigold", "#EAA221"], ["Saffron", "#F4C430"],
  ["Ochre", "#CC7722"], ["Copper", "#B87333"], ["Cinnamon", "#D2691E"], ["Ginger", "#B06500"],

  // Yellows & Golds
  ["Gold", "#FFD700"], ["Yellow", "#FFFF00"], ["Lemon", "#FFF700"], ["Canary", "#FFFF99"],
  ["Mustard", "#FFDB58"], ["Dandelion", "#F0E130"], ["Chartreuse", "#7FFF00"], ["Yellow Green", "#9ACD32"],
  ["Green Yellow", "#ADFF2F"], ["Khaki", "#F0E68C"], ["Dark Khaki", "#BDB76B"], ["Cream", "#FFFDD0"],
  ["Vanilla", "#F3E5AB"], ["Champagne", "#F7E7CE"], ["Flax", "#EEDC82"], ["Honey", "#EB9605"],
  ["Buttercup", "#F3E500"], ["Light Yellow", "#FFFFE0"], ["Pale Goldenrod", "#EEE8AA"], ["Goldenrod", "#DAA520"],
  ["Dark Goldenrod", "#B8860B"],

  // Greens & Olives
  ["Olive", "#808000"], ["Dark Olive Green", "#556B2F"], ["Olive Drab", "#6B8E23"], ["Moss Green", "#8A9A5B"],
  ["Sage", "#9DC183"], ["Pistachio", "#93C572"], ["Avocado", "#568203"], ["Forest Green", "#228B22"],
  ["Dark Green", "#006400"], ["Hunter Green", "#355E3B"], ["British Racing Green", "#004225"],
  ["Pine Green", "#01796F"], ["Emerald", "#50C878"], ["Jade", "#00A86B"], ["Malachite", "#0BDA51"],
  ["Sea Green", "#2E8B57"], ["Medium Sea Green", "#3CB371"], ["Mint", "#98FF98"], ["Mint Cream", "#F5FFFA"],
  ["Spring Green", "#00FF7F"], ["Lime", "#00FF00"], ["Lime Green", "#32CD32"], ["Kelly Green", "#4CBB17"],
  ["Lawn Green", "#7CFC00"], ["Celadon", "#ACE1AF"], ["Verdigris", "#43B3AE"], ["Viridian", "#40826D"],
  ["Fern", "#4F7942"], ["Jungle Green", "#29AB87"], ["Shamrock", "#009E60"],

  // Cyans & Teals
  ["Teal", "#008080"], ["Dark Cyan", "#008B8B"], ["Cyan", "#00FFFF"], ["Aqua", "#00FFFF"],
  ["Aquamarine", "#7FFFD4"], ["Turquoise", "#40E0D0"], ["Medium Turquoise", "#48D1CC"],
  ["Dark Turquoise", "#00CED1"], ["Robin Egg Blue", "#00CCCC"], ["Ice Blue", "#99FFFF"],
  ["Light Cyan", "#E0FFFF"], ["Pale Turquoise", "#AFEEEE"], ["Cadet Blue", "#5F9EA0"],
  ["Peacock Blue", "#005F69"], ["Lagoon", "#017987"], ["Cerulean Frost", "#6D9BC3"],

  // Blues
  ["Navy", "#000080"], ["Midnight Blue", "#191970"], ["Dark Blue", "#00008B"], ["Medium Blue", "#0000CD"],
  ["Blue", "#0000FF"], ["Royal Blue", "#4169E1"], ["Cobalt Blue", "#0047AB"], ["Ultramarine", "#3F00FF"],
  ["Sapphire", "#0F52BA"], ["Cerulean", "#007BA7"], ["Azure", "#007FFF"], ["Dodger Blue", "#1E90FF"],
  ["Deep Sky Blue", "#00BFFF"], ["Sky Blue", "#87CEEB"], ["Light Sky Blue", "#87CEFA"],
  ["Cornflower Blue", "#6495ED"], ["Steel Blue", "#4682B4"], ["Light Steel Blue", "#B0C4DE"],
  ["Powder Blue", "#B0E0E6"], ["Baby Blue", "#89CFF0"], ["Periwinkle", "#CCCCFF"], ["Denim", "#1560BD"],
  ["Prussian Blue", "#003153"], ["Indigo Dye", "#091F92"], ["Electric Blue", "#7DF9FF"],
  ["Teal Blue", "#367588"], ["Alice Blue", "#F0F8FF"],

  // Purples & Violets
  ["Indigo", "#4B0082"], ["Purple", "#800080"], ["Dark Magenta", "#8B008B"], ["Dark Violet", "#9400D3"],
  ["Blue Violet", "#8A2BE2"], ["Electric Violet", "#8F00FF"], ["Amethyst", "#9966CC"],
  ["Medium Purple", "#9370DB"], ["Slate Blue", "#6A5ACD"], ["Medium Slate Blue", "#7B68EE"],
  ["Dark Slate Blue", "#483D8B"], ["Orchid", "#DA70D6"], ["Medium Orchid", "#BA55D3"],
  ["Dark Orchid", "#9932CC"], ["Plum", "#DDA0DD"], ["Violet", "#EE82EE"], ["Lavender", "#E6E6FA"],
  ["Lilac", "#C8A2C8"], ["Mauve", "#E0B0FF"], ["Thistle", "#D8BFD8"], ["Eggplant", "#614051"],
  ["Mulberry", "#C54B8C"], ["Byzantium", "#702963"], ["Rebecca Purple", "#663399"],

  // Pinks & Magentas
  ["Magenta", "#FF00FF"], ["Fuchsia", "#FF00FF"], ["Hot Pink", "#FF69B4"], ["Deep Pink", "#FF1493"],
  ["Neon Pink", "#FF6EC7"], ["Rose", "#FF007F"], ["Cerise", "#DE3163"], ["Raspberry", "#E30B5C"],
  ["Coral Pink", "#F88379"], ["Flamingo", "#FC8EAC"], ["Blush", "#DE5D83"], ["Pink", "#FFC0CB"],
  ["Light Pink", "#FFB6C1"], ["Baby Pink", "#F4C2C2"], ["Misty Rose", "#FFE4E1"], ["Lavender Blush", "#FFF0F5"],
  ["Dusty Rose", "#DCAE96"], ["Bubblegum", "#FFC1CC"],

  // Browns & Earth Tones
  ["Espresso", "#4B3621"], ["Dark Brown", "#654321"], ["Chocolate", "#D2691E"], ["Saddle Brown", "#8B4513"],
  ["Sienna", "#A0522D"], ["Burnt Sienna", "#E97451"], ["Raw Umber", "#826644"], ["Burnt Umber", "#8A3324"],
  ["Brown", "#A52A2A"], ["Chestnut", "#954535"], ["Mahogany", "#C04000"], ["Auburn", "#A52A2A"],
  ["Sepia", "#704214"], ["Coffee", "#6F4E37"], ["Mocha", "#967969"], ["Taupe", "#483C32"],
  ["Bronze", "#CD7F32"], ["Peru", "#CD853F"], ["Sandy Brown", "#F4A460"], ["Tan", "#D2B48C"],
  ["Burlywood", "#DEB887"], ["Wheat", "#F5DEB3"], ["Navajo White", "#FFDEAD"], ["Bisque", "#FFE4C4"],
  ["Beige", "#F5F5DC"], ["Linen", "#FAF0E6"], ["Ecru", "#C2B280"], ["Sand", "#C2B280"],
  ["Caramel", "#FFD59A"], ["Terracotta Clay", "#C86D51"]
];

function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n));
}

function rgbToHex(r, g, b) {
  return (
    "#" +
    [r, g, b]
      .map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "").trim();
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  const num = parseInt(full, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }
  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360 / 360;
  s = clamp(s, 0, 100) / 100;
  l = clamp(l, 0, 100) / 100;
  if (s === 0) {
    const v = Math.round(l * 255);
    return { r: v, g: v, b: v };
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const hue2rgb = (t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  return {
    r: Math.round(hue2rgb(h + 1 / 3) * 255),
    g: Math.round(hue2rgb(h) * 255),
    b: Math.round(hue2rgb(h - 1 / 3) * 255)
  };
}

function rgbToHsv(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  const s = max === 0 ? 0 : d / max;
  let h = 0;
  if (d !== 0) {
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }
  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    v: Math.round(max * 100)
  };
}

function rgbToCmyk(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  const k = 1 - Math.max(r, g, b);
  if (k >= 0.9999) return { c: 0, m: 0, y: 0, k: 100 };
  const c = (1 - r - k) / (1 - k);
  const m = (1 - g - k) / (1 - k);
  const y = (1 - b - k) / (1 - k);
  return {
    c: Math.round(c * 100),
    m: Math.round(m * 100),
    y: Math.round(y * 100),
    k: Math.round(k * 100)
  };
}

function srgbToLinear(c) {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

function rgbToLab(r, g, b) {
  const rl = srgbToLinear(r);
  const gl = srgbToLinear(g);
  const bl = srgbToLinear(b);

  // sRGB D65 -> XYZ
  const x = (rl * 0.4124564 + gl * 0.3575761 + bl * 0.1804375) / 0.95047;
  const y = (rl * 0.2126729 + gl * 0.7151522 + bl * 0.0721750) / 1.00000;
  const z = (rl * 0.0193339 + gl * 0.1191920 + bl * 0.9503041) / 1.08883;

  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const fx = f(x);
  const fy = f(y);
  const fz = f(z);

  return {
    L: 116 * fy - 16,
    a: 500 * (fx - fy),
    b: 200 * (fy - fz)
  };
}

function rgbToOklch(r, g, b) {
  const rl = srgbToLinear(r);
  const gl = srgbToLinear(g);
  const bl = srgbToLinear(b);

  const l = Math.cbrt(0.4122214708 * rl + 0.5363325363 * gl + 0.0514459929 * bl);
  const m = Math.cbrt(0.2119034982 * rl + 0.6806995451 * gl + 0.1073969566 * bl);
  const s = Math.cbrt(0.0883024619 * rl + 0.2817188376 * gl + 0.6299787005 * bl);

  const L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s;
  const bVal = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s;

  const C = Math.sqrt(a * a + bVal * bVal);
  let H = (Math.atan2(bVal, a) * 180) / Math.PI;
  if (H < 0) H += 360;

  return {
    L: +(L * 100).toFixed(1),
    C: +C.toFixed(3),
    H: Math.round(H)
  };
}

// CIEDE2000 perceptual color difference
function ciede2000(lab1, lab2) {
  const rad = (deg) => (deg * Math.PI) / 180;
  const deg = (r) => (r * 180) / Math.PI;

  const C1 = Math.sqrt(lab1.a * lab1.a + lab1.b * lab1.b);
  const C2 = Math.sqrt(lab2.a * lab2.a + lab2.b * lab2.b);
  const Cbar = (C1 + C2) / 2;

  const Cbar7 = Math.pow(Cbar, 7);
  const G = 0.5 * (1 - Math.sqrt(Cbar7 / (Cbar7 + Math.pow(25, 7))));

  const a1p = (1 + G) * lab1.a;
  const a2p = (1 + G) * lab2.a;
  const C1p = Math.sqrt(a1p * a1p + lab1.b * lab1.b);
  const C2p = Math.sqrt(a2p * a2p + lab2.b * lab2.b);

  const hp = (b, ap) => {
    if (b === 0 && ap === 0) return 0;
    const angle = deg(Math.atan2(b, ap));
    return angle >= 0 ? angle : angle + 360;
  };
  const h1p = hp(lab1.b, a1p);
  const h2p = hp(lab2.b, a2p);

  const dLp = lab2.L - lab1.L;
  const dCp = C2p - C1p;

  let dhp = 0;
  if (C1p * C2p !== 0) {
    if (Math.abs(h2p - h1p) <= 180) dhp = h2p - h1p;
    else if (h2p - h1p > 180) dhp = h2p - h1p - 360;
    else dhp = h2p - h1p + 360;
  }

  const dHp = 2 * Math.sqrt(C1p * C2p) * Math.sin(rad(dhp / 2));

  const Lbarp = (lab1.L + lab2.L) / 2;
  const Cbarp = (C1p + C2p) / 2;

  let hbarp = h1p + h2p;
  if (C1p * C2p !== 0) {
    if (Math.abs(h1p - h2p) <= 180) hbarp = (h1p + h2p) / 2;
    else if (h1p + h2p < 360) hbarp = (h1p + h2p + 360) / 2;
    else hbarp = (h1p + h2p - 360) / 2;
  }

  const T =
    1 -
    0.17 * Math.cos(rad(hbarp - 30)) +
    0.24 * Math.cos(rad(2 * hbarp)) +
    0.32 * Math.cos(rad(3 * hbarp + 6)) -
    0.20 * Math.cos(rad(4 * hbarp - 63));

  const dTheta = 30 * Math.exp(-Math.pow((hbarp - 275) / 25, 2));
  const Cbarp7 = Math.pow(Cbarp, 7);
  const RC = 2 * Math.sqrt(Cbarp7 / (Cbarp7 + Math.pow(25, 7)));

  const Lbarp50 = Math.pow(Lbarp - 50, 2);
  const SL = 1 + (0.015 * Lbarp50) / Math.sqrt(20 + Lbarp50);
  const SC = 1 + 0.045 * Cbarp;
  const SH = 1 + 0.015 * Cbarp * T;
  const RT = -Math.sin(rad(2 * dTheta)) * RC;

  return Math.sqrt(
    Math.pow(dLp / SL, 2) +
      Math.pow(dCp / SC, 2) +
      Math.pow(dHp / SH, 2) +
      RT * (dCp / SC) * (dHp / SH)
  );
}

const INDEXED_COLORS = NAMED_COLORS.map(([name, hex]) => {
  const rgb = hexToRgb(hex);
  return {
    name,
    hex: hex.toUpperCase(),
    rgb,
    lab: rgbToLab(rgb.r, rgb.g, rgb.b)
  };
});

function findNearestColors(r, g, b, count = 6) {
  const targetLab = rgbToLab(r, g, b);
  return INDEXED_COLORS.map((entry) => ({
    ...entry,
    deltaE: ciede2000(targetLab, entry.lab)
  }))
    .sort((a, bEntry) => a.deltaE - bEntry.deltaE)
    .slice(0, count);
}

function classifyColorFamily(r, g, b) {
  const { h, s, l } = rgbToHsl(r, g, b);
  if (l <= 7) return "Black";
  if (l >= 94 && s < 20) return "White";
  if (s <= 11) return l < 45 ? "Dark Gray" : l > 75 ? "Light Gray" : "Gray";
  if (h < 15 || h >= 345) return l < 30 ? "Maroon / Dark Red" : "Red";
  if (h < 42) return l < 38 ? "Brown" : s < 45 ? "Tan / Earth" : "Orange";
  if (h < 65) return l < 40 ? "Olive" : "Yellow";
  if (h < 160) return "Green";
  if (h < 195) return "Cyan / Teal";
  if (h < 255) return "Blue";
  if (h < 295) return "Purple / Violet";
  return "Pink / Magenta";
}

function relativeLuminance(r, g, b) {
  return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b);
}

function contrastRatio(rgb1, rgb2) {
  const l1 = relativeLuminance(rgb1.r, rgb1.g, rgb1.b);
  const l2 = relativeLuminance(rgb2.r, rgb2.g, rgb2.b);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function parseColorInput(raw) {
  const input = raw.trim();
  if (!input) return null;

  // Named lookup
  const byName = INDEXED_COLORS.find((c) => c.name.toLowerCase() === input.toLowerCase());
  if (byName) return { ...byName.rgb };

  // Hex (#fff or #ffffff or ffffff)
  const hexMatch = input.match(/^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
  if (hexMatch) return hexToRgb(hexMatch[1]);

  // rgb(r, g, b) or r, g, b
  const rgbMatch = input.match(/^(?:rgba?\s*\(\s*)?(\d{1,3})\s*[,\s]\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})/i);
  if (rgbMatch) {
    return {
      r: clamp(Number(rgbMatch[1]), 0, 255),
      g: clamp(Number(rgbMatch[2]), 0, 255),
      b: clamp(Number(rgbMatch[3]), 0, 255)
    };
  }

  // hsl(h, s%, l%)
  const hslMatch = input.match(/^hsla?\s*\(\s*(-?\d+(?:\.\d+)?)\s*[,\s]\s*(\d{1,3})%?\s*[,\s]\s*(\d{1,3})%?/i);
  if (hslMatch) {
    return hslToRgb(Number(hslMatch[1]), Number(hslMatch[2]), Number(hslMatch[3]));
  }

  return null;
}

window.ColorEngine = {
  NAMED_COLORS,
  INDEXED_COLORS,
  rgbToHex,
  hexToRgb,
  rgbToHsl,
  hslToRgb,
  rgbToHsv,
  rgbToCmyk,
  rgbToLab,
  rgbToOklch,
  findNearestColors,
  classifyColorFamily,
  contrastRatio,
  parseColorInput
};
