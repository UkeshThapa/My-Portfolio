import {defineConfig} from '@playwright/test';
import {existsSync} from 'node:fs';
const chrome='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const port=process.env.TEST_PORT||'4319';
const base=(process.env.TEST_BASE||'/portfolio').replace(/\/$/,'');
const baseURL='http://127.0.0.1:'+port+base+'/';
export default defineConfig({
  testDir:'tests/e2e',workers:2,use:{baseURL,launchOptions:{executablePath:process.env.CHROME_PATH||(existsSync(chrome)?chrome:undefined)}},
  webServer:{command:'node ops/browser-site.mjs',url:baseURL,reuseExistingServer:false,timeout:120000},
});
