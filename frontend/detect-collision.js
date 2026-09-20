import fs from 'fs';
import { PNG } from 'pngjs';

fs.createReadStream('src/assets/environments/common_room/common_room_collision.png')
    .pipe(new PNG({ filterType: 4 }))
    .on('parsed', function () {
        const SCALE = 16;
        const w = Math.floor(this.width / SCALE);
        const h = Math.floor(this.height / SCALE);
        let out = '';

        for (let y = 0; y < h; y++) {
            for (let x = 0; x < w; x++) {
                // sample center of block
                let rCount = 0;
                let gCount = 0;
                for (let sy = 0; sy < SCALE; sy++) {
                    for (let sx = 0; sx < SCALE; sx++) {
                        const px = x * SCALE + sx;
                        const py = y * SCALE + sy;
                        if (px < this.width && py < this.height) {
                            const idx = (this.width * py + px) << 2;
                            const r = this.data[idx];
                            const g = this.data[idx + 1];
                            if (r > 200 && g < 100) rCount++;
                            else if (g > 200 && r < 100) gCount++;
                        }
                    }
                }
                if (rCount > gCount) out += '██';
                else out += '..';
            }
            out += '\n';
        }

        fs.writeFileSync('collision_map.txt', out);
    });
