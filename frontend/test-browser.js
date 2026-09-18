import puppeteer from 'puppeteer';
import fs from 'fs';

let logs = '';

(async () => {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    page.on('console', msg => {
        logs += 'BROWSER LOG: ' + msg.text() + '\n';
    });
    page.on('pageerror', err => {
        logs += 'BROWSER ERROR: ' + err.toString() + '\n';
    });

    console.log('Navigating to localhost:5173...');
    await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });

    console.log('Finished waiting. Closing browser.');
    await browser.close();

    fs.writeFileSync('browser-logs.txt', logs);
})();
