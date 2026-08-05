import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const outputUrl = new URL('../public/images/og/portfolio-cover.png', import.meta.url);
const outputPath = fileURLToPath(outputUrl);

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#EEEAE0" stroke-opacity="0.045" stroke-width="1"/>
    </pattern>
    <linearGradient id="accentWash" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#8588D8" stop-opacity="0.24"/>
      <stop offset="0.55" stop-color="#8588D8" stop-opacity="0.04"/>
      <stop offset="1" stop-color="#8588D8" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="#11131A"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <circle cx="1070" cy="108" r="290" fill="url(#accentWash)"/>
  <circle cx="1085" cy="108" r="228" fill="none" stroke="#EEEAE0" stroke-opacity="0.11"/>
  <path d="M0 497H1200" stroke="#EEEAE0" stroke-opacity="0.12"/>
  <path d="M816 0V497" stroke="#EEEAE0" stroke-opacity="0.09"/>

  <text x="76" y="78" fill="#B6B8EE" font-family="Arial, sans-serif" font-size="16" font-weight="700" letter-spacing="3">PORTFOLIO / BACKEND SYSTEMS</text>
  <text x="74" y="172" fill="#EEEAE0" font-family="Arial, sans-serif" font-size="72" font-weight="600" letter-spacing="-3">Andy Golovin</text>
  <text x="78" y="218" fill="#C3C0B8" font-family="Arial, sans-serif" font-size="21" font-weight="600" letter-spacing="2">Backend · Automation · AI</text>

  <text x="76" y="328" fill="#EEEAE0" font-family="Arial, sans-serif" font-size="42" font-weight="500" letter-spacing="-1.2">Backend-разработка, автоматизация</text>
  <text x="76" y="382" fill="#EEEAE0" font-family="Arial, sans-serif" font-size="42" font-weight="500" letter-spacing="-1.2">и AI-решения для бизнеса</text>
  <path d="M76 430H652" stroke="#8588D8" stroke-width="2"/>
  <circle cx="76" cy="430" r="5" fill="#B6B8EE"/>

  <g transform="translate(860 74)">
    <text x="0" y="74" fill="#B6B8EE" font-family="Arial, sans-serif" font-size="68" font-weight="400" letter-spacing="-5">AG</text>
    <text x="6" y="106" fill="#8F919B" font-family="monospace" font-size="12" letter-spacing="2">SYSTEMS / 2026</text>

    <g transform="translate(0 170)" fill="#171A23" stroke="#EEEAE0" stroke-opacity="0.2">
      <rect x="0" y="0" width="218" height="54" rx="12"/>
      <rect x="34" y="88" width="218" height="54" rx="12"/>
      <rect x="0" y="176" width="218" height="54" rx="12"/>
    </g>
    <g fill="#C3C0B8" font-family="Arial, sans-serif" font-size="15" font-weight="600">
      <text x="20" y="203">INPUT / API</text>
      <text x="54" y="291">PROCESS / CONTROL</text>
      <text x="20" y="379">OUTPUT / AUDIT</text>
    </g>
    <g stroke="#8588D8" stroke-width="2" fill="none">
      <path d="M109 224V258H143"/>
      <path d="M143 312V346H109"/>
    </g>
    <g fill="#6FA68F">
      <circle cx="198" cy="197" r="4"/>
      <circle cx="232" cy="285" r="4"/>
      <circle cx="198" cy="373" r="4"/>
    </g>
  </g>

  <text x="76" y="558" fill="#8F919B" font-family="monospace" font-size="16" letter-spacing="1">FastAPI · PostgreSQL · Docker · LLM</text>
  <text x="1124" y="558" text-anchor="end" fill="#8F919B" font-family="monospace" font-size="13">01 / 01</text>
</svg>`;

await mkdir(dirname(outputPath), { recursive: true });
await sharp(Buffer.from(svg))
  .png({ compressionLevel: 9, adaptiveFiltering: true, palette: true, quality: 95 })
  .toFile(outputPath);

const metadata = await sharp(outputPath).metadata();
if (metadata.width !== 1200 || metadata.height !== 630 || metadata.format !== 'png') {
  throw new Error(`Unexpected OG output: ${metadata.width}x${metadata.height} ${metadata.format}`);
}

console.log(`Generated ${outputPath} (${metadata.width}x${metadata.height})`);
