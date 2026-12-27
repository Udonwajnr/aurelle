// Builds the website's images in public/images/site from the original photographs.
// Run with: node scripts/prepare-images.mjs
//
// The originals are under 1400px wide, so browsers were stretching them on
// large and high-density screens. This enlarges them once, with a better
// filter and light sharpening. It cannot add detail that was never captured:
// larger originals dropped in under the same names as the originals will always look better.
//
// `sharp` comes with Next.js.
import sharp from "sharp";

const OUT = "public/images/site";
const RANGE = "public/products/Gemini_Generated_Image_ba01427803f3e936.jpeg";
const PRODUCT = "public/products/Gemini_Generated_Image_18ee37854802a6cc";
const NEW = "public/images/Gemini_Generated_Image_6dc09d7aba51a975";
const PORTRAIT =
  "public/hero/Gemini_Generated_Image_db7dd9cde91ff30d.jpeg";
const CLEANSER = `${NEW} (1).jpeg`;

const finish = (image) =>
  image.sharpen({ sigma: 1.1, m1: 0.4, m2: 2.2 }).jpeg({
    quality: 90,
    chromaSubsampling: "4:4:4",
    mozjpeg: true,
  });

/** Optionally crops [left, top, width, height], then enlarges. */
async function enlarge(source, name, { crop, scale = 2 } = {}) {
  let image = sharp(source);
  const { width } = await image.metadata();
  if (crop) {
    const [left, top, w, h] = crop;
    image = image.extract({ left, top, width: w, height: h });
  }
  const target = Math.round((crop ? crop[2] : width) * scale);
  await finish(image.resize({ width: target, kernel: "lanczos3" })).toFile(
    `${OUT}/${name}.jpeg`,
  );
}

const W = 1728;
const H = 2304;

/**
 * Cuts one product out of the group photo and stands it on the plain studio
 * backdrop of the cleanser photo. `outline` is an SVG path in the group
 * photo's coordinates; `foot` is the width and curve depth of the product's
 * base, which its shadows are fitted to.
 */
async function isolate(name, { box, foot, outline, scale, base }) {
  const [left, top, width, height] = box;
  const w = Math.round(width * scale);
  const h = Math.round(height * scale);
  const x = Math.round((W - w) / 2);
  const y = base - h;
  const rx = (foot[0] * scale) / 2;
  const ry = foot[1] * scale;

  // The empty left edge of the studio photo, stretched into a full backdrop.
  const backdrop = await sharp(CLEANSER)
    .extract({ left: 0, top: 0, width: 200, height: 1152 })
    .resize(W, H, { fit: "fill", kernel: "cubic" })
    .blur(24)
    .toBuffer();

  const mask = await sharp(
    Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${left} ${top} ${width} ${height}"><path d="${outline}" fill="#fff"/></svg>`,
    ),
  )
    .blur(1.6)
    .extractChannel("alpha")
    .toBuffer();

  const cutout = await sharp(
    await sharp(RANGE)
      .extract({ left, top, width, height })
      .resize(w, h, { kernel: "lanczos3" })
      .sharpen({ sigma: 1.4, m1: 0.3, m2: 2.5 })
      .toBuffer(),
  )
    .joinChannel(mask)
    .png()
    .toBuffer();

  const shadow = (cx, cy, rx, ry, opacity, blur) =>
    sharp(
      Buffer.from(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#5b4a36" fill-opacity="${opacity}"/></svg>`,
      ),
    )
      .blur(blur)
      .png()
      .toBuffer();

  await sharp(backdrop)
    .composite([
      { input: await shadow(W / 2 + rx * 1.1, base - ry - 6, rx * 1.1, ry + 12, 0.2, 34) },
      { input: await shadow(W / 2 + 5, base - ry + 3, rx * 1.01, ry + 4, 0.75, 5) },
      { input: cutout, left: x, top: y },
    ])
    .jpeg({ quality: 90, chromaSubsampling: "4:4:4", mozjpeg: true })
    .toFile(`${OUT}/${name}.jpeg`);
}

/**
 * The portrait, with the small print on the bottle reset. In the original it is
 * garbled. Each block of text is painted out by blending the clean bottle just
 * above and below it, then the right words are set at the same angle.
 */
async function portrait(name) {
  const scale = 2;
  const { data, info } = await sharp(PORTRAIT)
    .resize({ width: 1376 * scale, kernel: "lanczos3" })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Label coordinates: u runs along the text, v down the bottle, from the
  // middle of the brand name. In pixels of the original photo.
  const origin = [911, 426];
  const angle = (-13.5 * Math.PI) / 180;
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  const source = Buffer.from(data);

  const sample = (u, v, channel) => {
    const x = (origin[0] + u * cos - v * sin) * scale;
    const y = (origin[1] + u * sin + v * cos) * scale;
    const [x0, y0] = [Math.floor(x), Math.floor(y)];
    const at = (px, py) => source[(py * info.width + px) * 3 + channel];
    const [fx, fy] = [x - x0, y - y0];
    return (
      (at(x0, y0) * (1 - fx) + at(x0 + 1, y0) * fx) * (1 - fy) +
      (at(x0, y0 + 1) * (1 - fx) + at(x0 + 1, y0 + 1) * fx) * fy
    );
  };

  const blocks = [
    { u: [-40, 40.5], v: [25.5, 53] },
    { u: [-28, 37], v: [68, 84] },
  ];
  for (let y = 420 * scale; y < 530 * scale; y++) {
    for (let x = 870 * scale; x < 980 * scale; x++) {
      const dx = x / scale - origin[0];
      const dy = y / scale - origin[1];
      const u = dx * cos + dy * sin;
      const v = -dx * sin + dy * cos;
      const block = blocks.find(
        (b) => u > b.u[0] && u < b.u[1] && v > b.v[0] && v < b.v[1],
      );
      if (!block) continue;

      const [top, bottom] = block.v;
      const t = (v - top) / (bottom - top);
      const grain = (Math.random() - 0.5) * 3;
      for (let c = 0; c < 3; c++) {
        const above = (sample(u, top - 0.5, c) + sample(u, top - 1.5, c)) / 2;
        const below =
          (sample(u, bottom + 0.5, c) + sample(u, bottom + 1.5, c)) / 2;
        data[(y * info.width + x) * 3 + c] = above * (1 - t) + below * t + grain;
      }
    }
  }

  const label = await sharp(
    Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${info.width}" height="${info.height}" viewBox="0 0 1376 768">
        <g transform="translate(${origin}) rotate(-13.5)" font-family="Avenir Next, Lato, Helvetica Neue, sans-serif" font-weight="500" text-anchor="middle" fill="#262b22" fill-opacity="0.86">
          <text x="1" y="35.5" font-size="6" letter-spacing="0.25">VITAMIN C</text>
          <text x="1" y="44.5" font-size="6" letter-spacing="0.25">BRIGHTENING SERUM</text>
          <text x="1" y="79" font-size="5.6" letter-spacing="0.1">30ml / 1.0 fl oz</text>
        </g>
      </svg>`,
    ),
  )
    .blur(0.6)
    .toBuffer();

  await finish(
    sharp(
      await sharp(data, { raw: info })
        .composite([{ input: label }])
        .png()
        .toBuffer(),
    ),
  ).toFile(`${OUT}/${name}.jpeg`);
}

await Promise.all([
  portrait("portrait"),
  enlarge("public/hero/Gemini_Generated_Image_6dc09d7aba51a975 (2).jpeg", "model-with-range"),
  enlarge(RANGE, "full-range"),

  enlarge(CLEANSER, "facial-cleanser"),
  enlarge(`${PRODUCT}.jpeg`, "facial-cleanser-travertine"),
  enlarge(`${NEW}.jpeg`, "vitamin-c-serum"),
  enlarge(`${PRODUCT} (2).jpeg`, "hyaluronic-acid-serum"),
  enlarge(`${PRODUCT} (1).jpeg`, "daily-cream"),

  enlarge(CLEANSER, "facial-cleanser-detail", { crop: [190, 380, 480, 640], scale: 2.5 }),
  enlarge(`${NEW}.jpeg`, "vitamin-c-detail", { crop: [170, 210, 600, 800], scale: 2.2 }),
  enlarge(`${PRODUCT} (2).jpeg`, "hyaluronic-acid-detail", { crop: [230, 250, 640, 853] }),
  enlarge(`${PRODUCT} (1).jpeg`, "daily-cream-detail", { crop: [180, 360, 480, 640], scale: 2.5 }),
  enlarge(RANGE, "sunscreen-and-overnight-cream", { crop: [777, 130, 598, 590] }),

  isolate("spf-50-sunscreen", {
    box: [898, 164, 172, 426],
    foot: [82, 5],
    outline:
      "M906.5 173 Q906 171.5 908 171.5 L1060 171.5 Q1062 171.5 1061.5 173 L1060.5 190 L1034.5 480 C1034.5 490 1034 498 1029 500 L1026.5 503 L1024.5 584 C1021 588 1008 589.5 985 589.5 C962 589.5 947 587.5 944 584 L942 503 L942 500.5 C937 499.5 935 492 934 480 L908 190 Z",
    scale: 3.3,
    base: 2000,
  }),
  isolate("overnight-cream", {
    box: [1048, 472, 220, 213],
    foot: [196, 17],
    outline:
      "M1059 490 C1062 483 1110 478.7 1159 478.7 C1208 478.7 1256 483 1259 490 L1259 550 L1260 556 L1259.3 655 C1259.3 668 1252 672 1240 677 C1215 683 1190 684.7 1170 684.7 C1130 684.7 1090 681 1074 675 C1063 670 1057 665 1057 655 L1057 556 L1059 550 Z",
    scale: 3.7,
    base: 1960,
  }),
]);
