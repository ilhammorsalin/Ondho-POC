import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join, resolve } from 'node:path';

const chromeCandidates = [
  process.env.CHROME_BIN,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
].filter(Boolean);

const chromePath = chromeCandidates.find((candidate) => existsSync(candidate));

if (!chromePath) {
  throw new Error('No Chrome or Edge binary found for browser smoke test.');
}

const port = 9339;
const tempRoot = resolve(tmpdir());
const profileDir = join(tempRoot, `ondho-chrome-${process.pid}`);
const appUrl = process.env.APP_URL || 'http://127.0.0.1:4173/';
const screenshotPath = resolve('ondho-demo-verification.png');
const expectedArticles = [
  { id: 'n1', image: 'n1.png', verdict: 'Anti-Gov' },
  { id: 'n2', image: 'n2.png', verdict: 'Neutral' },
  { id: 'n3', image: 'n3.png', verdict: 'Pro-Gov' },
  { id: 'n4', image: 'n4.png', verdict: 'Anti-Gov' },
  { id: 'n5', image: 'n5.png', verdict: 'Neutral' },
  { id: 'n6', image: 'n6.png', verdict: 'Neutral' },
  { id: 'n7', image: 'n7.png', verdict: 'Anti-Gov' },
  { id: 'n8', image: 'n8.png', verdict: 'Neutral' },
  { id: 'n9', image: 'n9.png', verdict: 'Anti-Gov' },
  { id: 'n10', image: 'n10.png', verdict: 'Anti-Gov' }
];

mkdirSync(profileDir, { recursive: true });

const chrome = spawn(chromePath, [
  '--headless=new',
  '--disable-gpu',
  '--no-first-run',
  '--no-default-browser-check',
  '--disable-extensions',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profileDir}`,
  '--window-size=1842,940',
  'about:blank'
], {
  stdio: ['ignore', 'ignore', 'pipe']
});

let stderr = '';
chrome.stderr.on('data', (chunk) => {
  stderr += chunk.toString();
});

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function delay(ms) {
  return new Promise((resolveDelay) => setTimeout(resolveDelay, ms));
}

async function fetchJson(url, retries = 40) {
  let lastError;
  for (let attempt = 0; attempt < retries; attempt += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        return response.json();
      }
      lastError = new Error(`HTTP ${response.status}`);
    } catch (error) {
      lastError = error;
    }
    await delay(150);
  }
  throw lastError;
}

async function connectCdp(wsUrl) {
  const socket = new WebSocket(wsUrl);
  const pending = new Map();
  let nextId = 1;

  await new Promise((resolveOpen, rejectOpen) => {
    socket.addEventListener('open', resolveOpen, { once: true });
    socket.addEventListener('error', rejectOpen, { once: true });
  });

  socket.addEventListener('message', (event) => {
    const message = JSON.parse(event.data);
    if (!message.id || !pending.has(message.id)) {
      return;
    }

    const { resolveSend, rejectSend } = pending.get(message.id);
    pending.delete(message.id);

    if (message.error) {
      rejectSend(new Error(message.error.message));
      return;
    }

    resolveSend(message.result);
  });

  return {
    send(method, params = {}) {
      const id = nextId;
      nextId += 1;
      const payload = JSON.stringify({ id, method, params });

      return new Promise((resolveSend, rejectSend) => {
        pending.set(id, { resolveSend, rejectSend });
        socket.send(payload);
      });
    },
    close() {
      socket.close();
    }
  };
}

async function terminateChrome() {
  if (chrome.exitCode !== null) {
    return;
  }

  chrome.kill();

  await new Promise((resolveExit) => {
    chrome.once('exit', resolveExit);
    setTimeout(resolveExit, 1000);
  });
}

async function removeProfileDir() {
  const resolvedProfile = resolve(profileDir);
  if (!resolvedProfile.startsWith(tempRoot) || !basename(resolvedProfile).startsWith('ondho-chrome-')) {
    return;
  }

  for (let attempt = 0; attempt < 6; attempt += 1) {
    try {
      rmSync(resolvedProfile, { recursive: true, force: true });
      return;
    } catch (error) {
      if (error?.code !== 'EBUSY' && error?.code !== 'EPERM') {
        throw error;
      }
      await delay(200);
    }
  }

  console.warn(`Warning: Chrome profile cleanup skipped because files remained locked: ${resolvedProfile}`);
}

async function evaluate(cdp, expression) {
  const result = await cdp.send('Runtime.evaluate', {
    expression,
    awaitPromise: true,
    returnByValue: true
  });

  if (result.exceptionDetails) {
    const details = result.exceptionDetails;
    const description = details.exception?.description || details.text || 'Runtime evaluation failed.';
    throw new Error(description);
  }

  return result.result.value;
}

try {
  const targets = await fetchJson(`http://127.0.0.1:${port}/json/list`);
  const page = targets.find((target) => target.type === 'page');
  assert(page, 'Chrome did not expose a page target.');

  const cdp = await connectCdp(page.webSocketDebuggerUrl);
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Page.navigate', { url: appUrl });

  await evaluate(cdp, `
    new Promise((resolve) => {
      if (document.readyState === 'complete') {
        resolve(true);
      } else {
        window.addEventListener('load', () => resolve(true), { once: true });
      }
    })
  `);

  await evaluate(cdp, `
    new Promise((resolve, reject) => {
      const startedAt = Date.now();
      const check = () => {
        if (document.getElementById('siteShot')) {
          resolve(true);
          return;
        }
        if (Date.now() - startedAt > 5000) {
          reject(new Error('Timed out waiting for Ondho app to render'));
          return;
        }
        setTimeout(check, 100);
      };
      check();
    })
  `);

  const initialState = await evaluate(cdp, `({
    clickableZones: document.querySelectorAll('.clickable-zone').length,
    imageName: document.getElementById('siteShot').getAttribute('src')
  })`);

  assert(initialState.clickableZones === 10, `expected 10 clickable zones, found ${initialState.clickableZones}`);
  assert(initialState.imageName === 'Home_many.png', `expected Home_many.png, found ${initialState.imageName}`);

  for (const article of expectedArticles) {
    await evaluate(cdp, `document.querySelector('[data-article-target="${article.id}"]').click()`);
    await delay(1200);

    const articleState = await evaluate(cdp, `({
      imageName: document.getElementById('siteShot').getAttribute('src'),
      popupVisible: document.getElementById('ondhoPopup').classList.contains('visible'),
      extensionActive: document.getElementById('extensionButton').classList.contains('active'),
      verdict: document.querySelector('.verdict-title').textContent.trim(),
      urlText: document.getElementById('urlText').textContent,
      hiddenTargets: Array.from(document.querySelectorAll('.clickable-zone')).every((zone) => getComputedStyle(zone).display === 'none')
    })`);

    assert(articleState.imageName === article.image, `${article.id} should open ${article.image}, found ${articleState.imageName}`);
    assert(articleState.popupVisible, `${article.id} should show the Ondho popup.`);
    assert(articleState.extensionActive, `${article.id} should activate the extension icon.`);
    assert(articleState.verdict === article.verdict, `${article.id} expected ${article.verdict}, found ${articleState.verdict}`);
    assert(articleState.urlText.includes(article.id), `${article.id} URL should include the article id.`);
    assert(articleState.hiddenTargets, `${article.id} should hide article targets on the article page.`);

    await evaluate(cdp, `document.getElementById('backButton').click()`);
    await delay(350);

    const homeState = await evaluate(cdp, `({
      imageName: document.getElementById('siteShot').getAttribute('src'),
      targetCount: document.querySelectorAll('.clickable-zone').length,
      popupVisible: document.getElementById('ondhoPopup').classList.contains('visible')
    })`);

    assert(homeState.imageName === 'Home_many.png', `${article.id} back button should return to Home_many.png.`);
    assert(homeState.targetCount === 10, `${article.id} should restore all 10 targets.`);
    assert(!homeState.popupVisible, `${article.id} should hide popup after returning home.`);
  }

  await evaluate(cdp, `document.querySelector('[data-article-target="n10"]').click()`);
  await delay(1200);

  const screenshot = await cdp.send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: false
  });
  writeFileSync(screenshotPath, Buffer.from(screenshot.data, 'base64'));

  cdp.close();
  console.log(`Browser smoke checks passed. Screenshot: ${basename(screenshotPath)}`);
} finally {
  await terminateChrome();
  await removeProfileDir();
}
