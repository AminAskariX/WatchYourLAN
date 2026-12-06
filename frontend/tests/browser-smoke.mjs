import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const url = 'http://127.0.0.1:4173';
const output = process.env.SMOKE_SCREENSHOTS || 'screenshots';
await mkdir(output, { recursive: true });
const host = {ID:1,Name:'دستگاه آزمایشی',DNS:'test.invalid',Iface:'eth0',IP:'192.0.2.10',Mac:'02:00:00:00:00:01',Hw:'Test vendor',Date:'2026-12-06 00:01:02',Known:1,Now:1};
const config = {Host:'127.0.0.1',Port:'8840',Theme:'sand',Color:'dark',NodePath:'',Ifaces:'eth0',ArpStrs:[],Timeout:120,TrimHist:48,UseDB:'sqlite',LogLevel:'info'};
const browser = await chromium.launch({headless:true});
const page = await browser.newPage({viewport:{width:1440,height:900}});
const errors = [];
// Deliberately test the local fallback without CDN resources.
await page.route('https://cdn.jsdelivr.net/**', route => route.abort());
page.on('pageerror', e => errors.push(e.message));
// All API data is synthetic; no scan, WOL or mutation is sent to any network.
await page.route('**/api/**', async route => {
  const path = new URL(route.request().url()).pathname;
  const data = path === '/api/config' ? config : path === '/api/version' ? 'v2.1.4' :
    path === '/api/all' ? [host] : path === '/api/host/1' ? host :
    path.startsWith('/api/history/') ? [host] : null;
  if (data === null) throw new Error('Unexpected API request: '+path);
  await route.fulfill({json:data});
});
// Vite preview uses the same production base; local server maps root SPA routes.
const direction = async (lang, dir) => page.waitForFunction(([l,d]) =>
  document.documentElement.lang === l && document.documentElement.dir === d, [lang,dir]);
try {
  await page.goto(url + '/');
  await direction('fa','rtl');
  await page.getByText('۱۴۰۵/۰۹/۱۵', {exact:false}).first().waitFor();
  await page.getByText('192.0.2.10',{exact:true}).first().waitFor();
  assert.equal(await page.locator('a[dir="ltr"]').first().innerText(),'192.0.2.10');
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.wyl-nav')).display === 'flex');
  assert.equal(await page.locator('.wyl-brand img').evaluate(img => img.complete && img.naturalWidth > 0), true);
  await page.screenshot({path:output+'/home-fa.png',fullPage:true});
  await page.setViewportSize({width:390,height:844});
  assert.ok(await page.locator('.wyl-nav').evaluate(nav => nav.getBoundingClientRect().height <= 100), 'Mobile header too tall');
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+2), 'Mobile viewport overflows');
  await page.screenshot({path:output+'/mobile-fa.png',fullPage:true});
  await page.locator('#wyl-language').selectOption('en');
  await direction('en','ltr');
  await page.getByText('2026-12-06 00:01:02',{exact:true}).waitFor();
  await page.locator('#wyl-language').selectOption('fa');
  await direction('fa','rtl');
  await page.goto(url+'/config');
  await page.getByText('تنظیمات پایه',{exact:true}).waitFor();
  await page.getByText('تنظیمات اسکن',{exact:true}).waitFor();
  await page.screenshot({path:output+'/config-fa.png',fullPage:true});
  await page.goto(url+'/host/1');
  await page.getByText('اسکن پورت',{exact:true}).waitFor();
  await page.getByText('میزبان',{exact:true}).first().waitFor();
  await page.getByText('192.0.2.10',{exact:true}).waitFor();
  await page.screenshot({path:output+'/host-fa.png',fullPage:true});
  assert.deepEqual(errors,[]);
  console.log('Browser smoke passed with synthetic API data; no real network scanned.');
} finally { await browser.close(); }
