import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const srcDir = path.join(process.cwd(), "docs", "logos");
const outDir = path.join(process.cwd(), "public", "logos");
fs.mkdirSync(outDir, { recursive: true });

// Uniform archival off-white ink (#F4F3EF) for dark editorial #spaces surface
const INK = { r: 244, g: 243, b: 239 };

/**
 * Converts a PNG logo to crisp uniform #F4F3EF on pure transparent background.
 * - mode "alpha": keeps original alpha channel (for transparent PNGs like Aarde, Lovo, GLH)
 * - mode "luma": uses brightness as alpha (for white-on-black PNGs like Hard Rock)
 */
async function processPngLogo(srcFile, outFile, mode = "alpha") {
  const inputPath = path.join(srcDir, srcFile);
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    const idx = i * 4;
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    const a = data[idx + 3];

    let alpha = 0;
    if (mode === "invLuma") {
      // Dark/colored ink on opaque white background (e.g. Aarde)
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;
      alpha = luma > 240 ? 0 : Math.min(255, Math.round(((240 - luma) / 145) * 255));
    } else if (mode === "luma") {
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;
      alpha = luma < 24 ? 0 : Math.min(255, Math.round(((luma - 24) / 231) * 255));
      alpha = Math.round((alpha * a) / 255);
    } else {
      alpha = a;
    }

    out[idx] = INK.r;
    out[idx + 1] = INK.g;
    out[idx + 2] = INK.b;
    out[idx + 3] = alpha;
  }

  await sharp(out, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .trim()
    .resize({ height: 140, withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile(path.join(outDir, outFile));
}

function processSvgLogo(srcFile, outFile) {
  let svg = fs.readFileSync(path.join(srcDir, srcFile), "utf8");
  // Normalize all fills (black, #F9F77C, #801519, etc.) to #F4F3EF without touching fill="none"
  svg = svg
    .replace(/fill\s*=\s*"(?!none)[^"]*"/gi, 'fill="#F4F3EF"')
    .replace(/fill\s*:\s*(?!none)[^;}"']+/gi, "fill:#F4F3EF");
  fs.writeFileSync(path.join(outDir, outFile), svg, "utf8");
}

await processPngLogo("Logo_pequeno_arde.png", "aarde.png", "invLuma");
await processPngLogo("glh-logo.png", "glh.png", "alpha");
await processPngLogo("Hard Rock.png", "hard-rock.png", "alpha");
await processPngLogo("lovo-bar-madrid.png", "lovo-bar.png", "alpha");

processSvgLogo("Logo-menu-emergente_azotea.svg", "azotea.svg");
processSvgLogo("TIPO_POS.svg", "nubel.svg");
processSvgLogo("Logo-Picalagartos-header.svg", "picalagartos.svg");

console.log("Processed all 7 partner logos to uniform monochrome #F4F3EF in public/logos/.");
