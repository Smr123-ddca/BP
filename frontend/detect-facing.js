import fs from 'fs';
import { PNG } from 'pngjs';

fs.createReadStream('src/assets/characters/shriya/shriya_walk.png')
    .pipe(new PNG({ filterType: 4 }))
    .on('parsed', function () {
        const frameW = 1374 / 4;
        const frameH = 1145 / 4;

        console.log('Analyzing 16 frames:');
        for (let row = 0; row < 4; row++) {
            for (let col = 0; col < 4; col++) {
                const frameId = row * 4 + col;
                const startX = Math.floor(col * frameW);
                const startY = Math.floor(row * frameH);
                const endX = Math.floor((col + 1) * frameW);
                const endY = Math.floor((row + 1) * frameH);

                let sumX = 0, count = 0;
                for (let y = startY; y < endY; y++) {
                    for (let x = startX; x < endX; x++) {
                        const idx = (this.width * y + x) << 2;
                        const a = this.data[idx + 3];
                        if (a > 50) {
                            sumX += (x - startX); // relative X
                            count++;
                        }
                    }
                }
                const centerX = count > 0 ? sumX / count : 0;
                // Center of frame is frameW / 2 = 343.5 / 2 = 171.75
                const offset = centerX - (frameW / 2);
                let facing = 'CENTER';
                if (offset < -5) facing = 'LEFT';
                if (offset > 5) facing = 'RIGHT';

                console.log(`Frame ${frameId} (Row ${row + 1} Col ${col + 1}): offset ${offset.toFixed(2)} -> suggests ${facing}`);
            }
        }
    });
