/* =========================================================
   CYBER SECURITY MHK — test helpers
   ---------------------------------------------------------
   No npm packages: the tests use Node's own test runner
   (node --test) and drive a real Chrome (or Edge / Chromium)
   in headless mode over the DevTools protocol.

   Every test run starts its own copy of server/server.js on a
   free port, with a new empty database in the temp folder, so
   the real database in server/data is never touched.
   ========================================================= */
'use strict';

const fs = require('node:fs');
const os = require('node:os');
const net = require('node:net');
const path = require('node:path');
const { spawn } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

/* ---------- files ---------- */
const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8');
const exists = file => fs.existsSync(path.join(ROOT, file));
const tempDir = name => fs.mkdtempSync(path.join(os.tmpdir(), `mhk-${name}-`));

async function removeDir(dir) {
  // Chrome on Windows keeps its profile locked for a moment after it exits
  for (let i = 0; i < 10; i++) {
    try { fs.rmSync(dir, { recursive: true, force: true }); return; } catch { await sleep(300); }
  }
}

/** Every built page: English in the root, Arabic in ar/ (404.html exists once). */
function builtPages() {
  const root = fs.readdirSync(ROOT).filter(f => f.endsWith('.html'));
  const ar = fs.readdirSync(path.join(ROOT, 'ar')).filter(f => f.endsWith('.html')).map(f => 'ar/' + f);
  return [...root, ...ar];
}

/* ---------- the site server ---------- */
function freePort() {
  return new Promise((resolve, reject) => {
    const probe = net.createServer();
    probe.once('error', reject);
    probe.listen(0, '127.0.0.1', () => { const { port } = probe.address(); probe.close(() => resolve(port)); });
  });
}

/**
 * Starts server/server.js on a free port with an empty database in the temp folder.
 * Returns { base, port, stop(), start(), cleanup() }; stop() and start() keep the same port (for offline tests).
 */
async function startServer() {
  const port = await freePort();
  const dataDir = tempDir('data');
  const base = `http://127.0.0.1:${port}/`;
  let child = null;
  const server = {
    base,
    port,
    async start() {
      child = spawn(process.execPath, [path.join(ROOT, 'server', 'server.js')], {
        env: { ...process.env, PORT: String(port), HOST: '127.0.0.1', MHK_DATA_DIR: dataDir, TRUST_PROXY: '' },
        stdio: ['ignore', 'ignore', 'pipe']
      });
      let stderr = '';
      child.stderr.on('data', d => { stderr += d; });
      for (let i = 0; i < 100; i++) {
        if (child.exitCode !== null) throw new Error('server/server.js stopped: ' + stderr);
        try { if ((await fetch(base + 'api/health')).ok) return; } catch { /* not listening yet */ }
        await sleep(100);
      }
      throw new Error('server/server.js did not start: ' + stderr);
    },
    async stop() {
      if (!child || child.exitCode !== null) return;
      const exited = new Promise(resolve => child.once('exit', resolve));
      child.kill();
      await exited;
    },
    async cleanup() {
      await server.stop();
      await removeDir(dataDir);
    }
  };
  await server.start();
  return server;
}

/* ---------- headless Chrome ---------- */
function findChrome() {
  if (process.env.CHROME_PATH) return fs.existsSync(process.env.CHROME_PATH) ? process.env.CHROME_PATH : null;
  const candidates = {
    win32: [
      path.join(process.env.PROGRAMFILES || 'C:\\Program Files', 'Google/Chrome/Application/chrome.exe'),
      path.join(process.env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)', 'Google/Chrome/Application/chrome.exe'),
      path.join(process.env.LOCALAPPDATA || '', 'Google/Chrome/Application/chrome.exe'),
      path.join(process.env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)', 'Microsoft/Edge/Application/msedge.exe'),
      path.join(process.env.PROGRAMFILES || 'C:\\Program Files', 'Microsoft/Edge/Application/msedge.exe')
    ],
    darwin: [
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Chromium.app/Contents/MacOS/Chromium',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'
    ]
  }[process.platform] || ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge']
    .flatMap(name => (process.env.PATH || '').split(path.delimiter).map(dir => path.join(dir, name)));
  return candidates.find(file => file && fs.existsSync(file)) || null;
}

const CHROME = findChrome();
/** Use as the options of a browser test: it is skipped (not failed) when no Chrome is installed. */
const needsChrome = { skip: CHROME ? false : 'Chrome, Edge or Chromium not found (set CHROME_PATH to run the browser tests)' };

/**
 * Opens a headless browser with one tab.
 * page.eval(js) runs code in the page, page.go(url) opens a page, page.waitFor(js) waits until js is truthy.
 * page.errors collects JavaScript errors, failed requests and CSP violations.
 */
async function openBrowser({ width = 1280, height = 900, mobile = false, downloads = null } = {}) {
  const profile = tempDir('chrome');
  const chrome = spawn(CHROME, [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--disable-extensions',
    // an English browser everywhere (an Arabic one would open the Arabic pages); Linux reads LANGUAGE instead
    '--lang=en-US',
    // GitHub's Linux machines: Chrome's sandbox needs kernel features they may not allow (only our test site is opened)
    ...(process.env.CI ? ['--no-sandbox'] : []),
    '--remote-debugging-port=0', '--user-data-dir=' + profile, `--window-size=${width},${height}`, 'about:blank'
  ], { stdio: 'ignore', env: { ...process.env, LANGUAGE: 'en_US' } });

  // Chrome writes the port it picked into the profile folder. Up to 30 s: a cold start on a busy
  // GitHub machine once took over 10 s (run #9), and a slow start must not block publishing.
  let port = null;
  for (let i = 0; i < 300 && !port; i++) {
    await sleep(100);
    try { port = Number(fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]) || null; } catch { /* not yet */ }
  }
  if (!port) { chrome.kill(); throw new Error('Chrome did not start in 30 s'); }
  let target = null;
  for (let i = 0; i < 50 && !target; i++) {
    try { target = (await (await fetch(`http://127.0.0.1:${port}/json`, { signal: AbortSignal.timeout(5000) })).json()).find(t => t.type === 'page'); } catch { /* not yet */ }
    if (!target) await sleep(100);
  }

  const connect = async url => {
    const ws = new WebSocket(url);
    await new Promise((resolve, reject) => { ws.addEventListener('open', resolve); ws.addEventListener('error', reject); });
    let id = 0;
    const pending = new Map();
    const listeners = [];
    ws.addEventListener('message', event => {
      const msg = JSON.parse(event.data);
      if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); return; }
      listeners.forEach(fn => fn(msg));
    });
    // Every call to the browser ends: with its answer, an error after `timeout` ms, or an error when
    // the connection closes (Chrome may close it before answering, e.g. to Browser.close). Without
    // this a test could wait forever, until GitHub stops the whole run.
    ws.addEventListener('close', () => {
      for (const done of pending.values()) done({ error: { message: 'the browser connection closed' } });
      pending.clear();
    });
    const send = (method, params = {}, timeout = 30000) => new Promise((resolve, reject) => {
      if (ws.readyState !== WebSocket.OPEN) { reject(new Error(`${method}: the browser connection is closed`)); return; }
      const n = ++id;
      const timer = setTimeout(() => {
        pending.delete(n);
        reject(new Error(`${method}: no answer from the browser in ${timeout / 1000} s`));
      }, timeout);
      pending.set(n, msg => {
        clearTimeout(timer);
        if (msg.error) reject(new Error(`${method}: ${msg.error.message}`)); else resolve(msg.result);
      });
      ws.send(JSON.stringify({ id: n, method, params }));
    });
    return { ws, send, on: fn => listeners.push(fn) };
  };

  if (!target) { chrome.kill(); throw new Error('Chrome started but opened no page'); }
  const browserConn = await connect((await (await fetch(`http://127.0.0.1:${port}/json/version`, { signal: AbortSignal.timeout(5000) })).json()).webSocketDebuggerUrl);
  if (downloads) await browserConn.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: downloads });
  const conn = await connect(target.webSocketDebuggerUrl);

  const page = {
    send: conn.send,
    /** Listens to every event the browser sends (e.g. Audits.issueAdded). */
    on: conn.on,
    errors: [],
    requests: [],
    /** Runs JavaScript in the page and returns the (JSON) result; throws if the code throws. */
    async eval(expression) {
      const r = await conn.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    },
    /** Waits until the expression is truthy (also across page loads); returns its value. */
    async waitFor(expression, { timeout = 8000, label = expression } = {}) {
      const end = Date.now() + timeout;
      let last;
      while (Date.now() < end) {
        try { last = await page.eval(expression); if (last) return last; } catch { /* page is changing */ }
        await sleep(100);
      }
      throw new Error(`Timed out waiting for: ${label} (last value: ${JSON.stringify(last)})`);
    },
    /** Opens a page and waits until it has loaded and its scripts have run. */
    async go(url, { settle = 400 } = {}) {
      page.requests = [];
      await conn.send('Page.navigate', { url });
      await sleep(150);
      await page.waitFor(`document.readyState === 'complete' && !!document.body`, { timeout: 15000, label: 'page load of ' + url });
      await sleep(settle);
    },
    /** Sets the files of an <input type="file"> (by CSS selector). */
    async chooseFile(selector, file) {
      const doc = await conn.send('DOM.getDocument', { depth: 0 });
      const { nodeId } = await conn.send('DOM.querySelector', { nodeId: doc.root.nodeId, selector });
      await conn.send('DOM.setFileInputFiles', { nodeId, files: [file] });
    },
    async close() {
      try { await browserConn.send('Browser.close', {}, 5000); } catch { /* closed already, or closed before answering */ }
      await new Promise(resolve => { if (chrome.exitCode !== null) resolve(); else { chrome.once('exit', resolve); setTimeout(resolve, 3000); } });
      if (chrome.exitCode === null) chrome.kill();
      browserConn.ws.close(); conn.ws.close();
      await removeDir(profile);
    }
  };

  conn.on(msg => {
    if (msg.method === 'Runtime.exceptionThrown') {
      page.errors.push('JS error: ' + (msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text));
    } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
      page.errors.push('console.error: ' + msg.params.args.map(a => a.value ?? a.description).join(' '));
    } else if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') {
      page.errors.push(`${msg.params.entry.source}: ${msg.params.entry.text} ${msg.params.entry.url || ''}`.trim());
    } else if (msg.method === 'Network.requestWillBeSent') {
      page.requests.push(msg.params.request.url);
    }
  });
  await conn.send('Page.enable');
  await conn.send('Runtime.enable');
  await conn.send('Log.enable');
  await conn.send('Network.enable');
  await conn.send('DOM.enable');
  if (mobile) await conn.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile: true });
  return page;
}

/** Errors worth failing a test for (a 404 the test asked for on purpose is not one). */
const realErrors = (errors, { allow = [] } = {}) =>
  errors.filter(e => !allow.some(re => re.test(e)));

/** Removes everything the site saved in this browser (localStorage keys mhk:*, the session flag). */
const CLEAR_SITE = `Object.keys(localStorage).filter(k => k.startsWith('mhk:')).forEach(k => localStorage.removeItem(k)); sessionStorage.clear(); true`;

module.exports = {
  ROOT, sleep, read, exists, tempDir, removeDir, builtPages,
  startServer, CHROME, needsChrome, openBrowser, realErrors, CLEAR_SITE
};
