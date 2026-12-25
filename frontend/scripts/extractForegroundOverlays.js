import fs from 'fs';
import path from 'path';
import { PNG } from 'pngjs';

const bgPath = 'src/assets/environments/common_room/common_room_bg.png';
const colPath = 'src/assets/environments/common_room/common_room_collision.png';
const outDir = 'src/assets/environments/common_room/overlays';

fs.mkdirSync(outDir, { recursive: true });

const bg = PNG.sync.read(fs.readFileSync(bgPath));
const col = PNG.sync.read(fs.readFileSync(colPath));

if (bg.width !== col.width || bg.height !== col.height) {
    throw new Error(`Dimension mismatch: bg=${bg.width}x${bg.height}, col=${col.width}x${col.height}`);
}

const isGreenFloor = (x, y) => {
    const i = (y * col.width + x) << 2;
    const r = col.data[i];
    const g = col.data[i + 1];
    const b = col.data[i + 2];
    return g > 170 && r < 110 && b < 150;
};

const regions = [
    { name: 'birthday_table', x: 610, y: 350, w: 365, h: 168 },
    { name: 'cafe_counter', x: 75, y: 195, w: 410, h: 215 },
    { name: 'sofa_lounge', x: 80, y: 525, w: 245, h: 255, exclude: { x: 225, y: 675, w: 178, h: 98 } },
    { name: 'coffee_table', x: 225, y: 675, w: 178, h: 98 },
    { name: 'laptop_desk', x: 1205, y: 430, w: 200, h: 165 },
    { name: 'round_table', x: 1330, y: 370, w: 148, h: 120 },
    { name: 'gift_shelves', x: 970, y: 625, w: 420, h: 228 }
];

for (const reg of regions) {
    const out = new PNG({ width: reg.w, height: reg.h });
    for (let dy = 0; dy < reg.h; dy++) {
        for (let dx = 0; dx < reg.w; dx++) {
            const sx = reg.x + dx;
            const sy = reg.y + dy;
            const dstIdx = (dy * reg.w + dx) << 2;

            const inExcluded = reg.exclude &&
                sx >= reg.exclude.x && sx < reg.exclude.x + reg.exclude.w &&
                sy >= reg.exclude.y && sy < reg.exclude.y + reg.exclude.h;

            if (sx < 0 || sy < 0 || sx >= bg.width || sy >= bg.height || inExcluded || isGreenFloor(sx, sy)) {
                out.data[dstIdx] = 0;
                out.data[dstIdx + 1] = 0;
                out.data[dstIdx + 2] = 0;
                out.data[dstIdx + 3] = 0;
            } else {
                const srcIdx = (sy * bg.width + sx) << 2;
                out.data[dstIdx] = bg.data[srcIdx];
                out.data[dstIdx + 1] = bg.data[srcIdx + 1];
                out.data[dstIdx + 2] = bg.data[srcIdx + 2];
                out.data[dstIdx + 3] = bg.data[srcIdx + 3];
            }
        }
    }
    const outPath = path.join(outDir, `${reg.name}.png`);
    fs.writeFileSync(outPath, PNG.sync.write(out));
    console.log(`Generated ${outPath} (${reg.w}x${reg.h} at ${reg.x},${reg.y})`);
}
