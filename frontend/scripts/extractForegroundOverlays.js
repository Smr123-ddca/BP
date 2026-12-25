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

const inRect = (sx, sy, r) =>
    sx >= r.x && sx < r.x + r.w && sy >= r.y && sy < r.y + r.h;

const regions = [
    // Upper chairs behind the birthday table (sorted independently from the table/cake)
    {
        name: 'birthday_table_top_chairs',
        x: 700, y: 330, w: 175, h: 45,
        excludes: [{ x: 752, y: 330, w: 68, h: 45 }]
    },
    // Birthday table & cake (excludes upper chair seats while preserving cake & candles)
    {
        name: 'birthday_table',
        x: 610, y: 365, w: 365, h: 153,
        excludes: [
            { x: 700, y: 365, w: 52, h: 10 },
            { x: 820, y: 365, w: 55, h: 10 }
        ]
    },
    // Cafe counter (excludes chalkboard so chalkboard sorts independently at front)
    {
        name: 'cafe_counter',
        x: 75, y: 195, w: 410, h: 215,
        excludes: [{ x: 354, y: 352, w: 80, h: 75 }]
    },
    { name: 'cafe_chalkboard', x: 354, y: 352, w: 80, h: 75 },
    // Split L-shaped sofa into horizontal back and vertical left arm
    {
        name: 'sofa_horiz_back',
        x: 80, y: 525, w: 245, h: 120
    },
    {
        name: 'sofa_vert_arm',
        x: 80, y: 645, w: 112, h: 135
    },
    { name: 'coffee_table', x: 225, y: 675, w: 178, h: 98 },
    // Lounge poufs & corner plant
    { name: 'lounge_pouf_bot_l', x: 188, y: 784, w: 68, h: 66 },
    { name: 'lounge_pouf_bot_r', x: 336, y: 780, w: 68, h: 70 },
    { name: 'lounge_pouf_right', x: 436, y: 736, w: 156, h: 114 },
    // Photo booth balloons & foreground sign/camera
    { name: 'photo_balloons', x: 1094, y: 205, w: 48, h: 172 },
    { name: 'photo_saycheese_camera', x: 1142, y: 262, w: 142, h: 115 },
    // Entrance pillars
    { name: 'entrance_pillar_left', x: 608, y: 778, w: 124, h: 188 },
    { name: 'entrance_pillar_right', x: 842, y: 778, w: 130, h: 188 },
    // Existing right-side furniture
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

            const excluded = reg.excludes && reg.excludes.some((r) => inRect(sx, sy, r));

            if (sx < 0 || sy < 0 || sx >= bg.width || sy >= bg.height || excluded || isGreenFloor(sx, sy)) {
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
