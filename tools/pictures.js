// The icon and the share card, photographed from the real game.  node tools/pictures.js outdir
const { chromium } = require('playwright'), path = require('path'); const URL = process.env.PITH || 'http://localhost:8123/dist/index.html', out = process.argv[2] || 'public';
const go = async (br, w, h, f) => { const cx = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2 }); const p = await cx.newPage(); await p.addInitScript(() => { let s = 7; Math.random = () => (s = (s * 16807) % 2147483647) / 2147483647; }); await p.goto(URL + '#m'); await p.waitForFunction('window.pith&&pith.ready'); await p.addStyleTag({ content: '.rnd,#count,#toast,#card,#hint,#words{display:none!important}' }); await p.evaluate('pith.blind=true'); await f(p); await p.close(); };
(async () => { const br = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  await Promise.all([
    // the title, with the first curl already lifting
    go(br, 1200, 630, async p => { await p.evaluate("(()=>{for(let i=0;i<60*2.6;i++){pith.tick(1/60)}pith.blind=false;pith.tick(1/240)})()"); await p.screenshot({ path: path.join(out, 'card.jpg'), type: 'jpeg', quality: 88 }); }),
    go(br, 512, 512, async p => { await p.evaluate("(()=>{pith.first=false;pith.play(PithBy.marmalade,{});const r=new PithRobot(pith.st,{kind:'whole'});for(let i=0;i<60*6.2;i++){r.tick(1/60);pith.tick(1/60)}pith.blind=false;pith.tick(1/240)})()"); await p.screenshot({ path: path.join(out, 'icon-raw.png') }); }) ]); await br.close(); })();
