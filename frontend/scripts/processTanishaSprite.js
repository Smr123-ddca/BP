import fs from 'fs';
import { PNG } from 'pngjs';

const srcPath = 'src/assets/characters/tanisha/tanisha_walking.png';
const destPath = 'src/assets/characters/tanisha/tanisha_runtime.png';

fs.createReadStream(srcPath).pipe(new PNG({ filterType: 4 })).on('parsed', function () {
    const dest = new PNG({ width: 1256, height: 1256 });
    const FRAME_SIZE = 314;

    for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
            const startX = Math.round((col * 1254) / 4);
            const startY = Math.round((row * 1254) / 4);
            const endX = Math.round(((col + 1) * 1254) / 4);
            const endY = Math.round(((row + 1) * 1254) / 4);

            const cellW = endX - startX;
            const cellH = endY - startY;

            // Offset destination so bottom is perfectly anchored, and center horizontally
            const dx = Math.floor((FRAME_SIZE - cellW) / 2);
            const dy = FRAME_SIZE - cellH;

            for (let y = 0; y < cellH; y++) {
                for (let x = 0; x < cellW; x++) {
                    const srcIdx = ((startY + y) * this.width + (startX + x)) << 2;
                    const destIdx = (((row * FRAME_SIZE) + dy + y) * dest.width + ((col * FRAME_SIZE) + dx + x)) << 2;

                    dest.data[destIdx] = this.data[srcIdx];
                    dest.data[destIdx + 1] = this.data[srcIdx + 1];
                    dest.data[destIdx + 2] = this.data[srcIdx + 2];
                    dest.data[destIdx + 3] = this.data[srcIdx + 3];
                }
            }
        }
    }

    dest.pack().pipe(fs.createWriteStream(destPath)).on('finish', () => {
        console.log('Successfully generated tanisha_runtime.png at 1256x1256');
    });
});
