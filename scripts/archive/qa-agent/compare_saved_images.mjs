import {chromium} from 'playwright';
import {readFile,writeFile} from 'node:fs/promises';
import {comparePng} from '../../qa-agent/studio.mjs';
const root='out/qa-agent-init/2026-12-05/google-chrome-headed';
const browser=await chromium.launch();
try{const page=await browser.newPage();const result=await comparePng(page,await readFile(`${root}/determinism-first.png`),await readFile(`${root}/determinism-repeated.png`));console.log(JSON.stringify(result));await writeFile(`${root}/pixel-comparison.json`,JSON.stringify(result,null,2));}finally{await browser.close();}
