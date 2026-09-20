import puppeteer from 'puppeteer';
import fs from 'fs';

(async () => {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    let logs = '';
    page.on('console', msg => logs += `[BROWSER] ${msg.text()}\n`);

    await page.goto('http://localhost:5000', { waitUntil: 'networkidle0' });

    // Press F1 to reveal React overlay (might need 'F1' key)
    await page.keyboard.press('F1');
    await new Promise(r => setTimeout(r, 1000)); // Wait for render

    console.log('--- HOLDING D (RIGHT) ---');
    await page.keyboard.down('d');

    for (let i = 0; i < 20; i++) {
        await new Promise(r => setTimeout(r, 100)); // Approx every few frames
        const debugText = await page.evaluate(() => {
            const el = document.querySelector('.debug-layer');
            return el ? el.innerText : 'NO DEBUG LAYER';
        });

        if (debugText !== 'NO DEBUG LAYER') {
            const animMatch = debugText.match(/Animation:\s*(.+)/);
            const frameMatch = debugText.match(/Frame:\s*(.+)/);
            const facMatch = debugText.match(/Facing:\s*(.+)/);
            console.log(`Anim: ${animMatch ? animMatch[1] : 'null'}, Frame: ${frameMatch ? frameMatch[1] : 'null'}, Facing: ${facMatch ? facMatch[1] : 'null'}`);
        } else {
            console.log('No debug layer found yet');
        }
    }

    await page.keyboard.up('d');
    await browser.close();
})();
