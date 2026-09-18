import fs from 'fs';
import { PNG } from 'pngjs';

fs.createReadStream('src/assets/characters/shriya/shriya_master.png.png')
    .pipe(new PNG({ filterType: 4 }))
    .on('parsed', function () {
        const width = this.width;
        const height = this.height;
        let out = `Dimensions: ${width}x${height}\n`;

        const emptyRows = [];
        for (let y = 0; y < height; y++) {
            let empty = true;
            for (let x = 0; x < width; x++) {
                const idx = (width * y + x) << 2;
                if (this.data[idx + 3] > 0) { // Alpha checking
                    empty = false;
                    break;
                }
            }
            if (empty) emptyRows.push(y);
        }

        const emptyCols = [];
        for (let x = 0; x < width; x++) {
            let empty = true;
            for (let y = 0; y < height; y++) {
                const idx = (width * y + x) << 2;
                if (this.data[idx + 3] > 0) {
                    empty = false;
                    break;
                }
            }
            if (empty) emptyCols.push(x);
        }

        let inBlock = false;
        let blockStarts = [];
        let blockEnds = [];
        for (let y = 0; y < height; y++) {
            const empty = emptyRows.includes(y);
            if (!empty && !inBlock) {
                inBlock = true;
                blockStarts.push(y);
            } else if (empty && inBlock) {
                inBlock = false;
                blockEnds.push(y);
            }
        }
        if (inBlock) blockEnds.push(height - 1);

        out += 'Row blocks:\n';
        for (let i = 0; i < blockStarts.length; i++) {
            out += `Y: ${blockStarts[i]} to ${blockEnds[i]} (Height: ${blockEnds[i] - blockStarts[i]})\n`;
        }

        inBlock = false;
        blockStarts = [];
        blockEnds = [];
        for (let x = 0; x < width; x++) {
            const empty = emptyCols.includes(x);
            if (!empty && !inBlock) {
                inBlock = true;
                blockStarts.push(x);
            } else if (empty && inBlock) {
                inBlock = false;
                blockEnds.push(x);
            }
        }
        if (inBlock) blockEnds.push(width - 1);

        out += 'Col blocks:\n';
        for (let i = 0; i < blockStarts.length; i++) {
            out += `X: ${blockStarts[i]} to ${blockEnds[i]} (Width: ${blockEnds[i] - blockStarts[i]})\n`;
        }

        fs.writeFileSync('bounds.txt', out);
    });
