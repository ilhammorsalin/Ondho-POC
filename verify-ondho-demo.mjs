import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const indexPath = resolve('index.html');
const packagePath = resolve('package.json');
const mainPath = resolve('src/main.js');
const stylesPath = resolve('src/styles.css');
const workflowPath = resolve('.github/workflows/deploy.yml');
const viteConfigPath = resolve('vite.config.js');

const html = readFileSync(indexPath, 'utf8');
const packageJson = JSON.parse(readFileSync(packagePath, 'utf8'));
const main = readFileSync(mainPath, 'utf8');

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

const expectedArticles = [
  ['n1', 'Anti-Gov'],
  ['n2', 'Neutral'],
  ['n3', 'Pro-Gov'],
  ['n4', 'Anti-Gov'],
  ['n5', 'Neutral'],
  ['n6', 'Neutral'],
  ['n7', 'Anti-Gov'],
  ['n8', 'Neutral'],
  ['n9', 'Anti-Gov'],
  ['n10', 'Anti-Gov']
];

assert(existsSync(packagePath), 'package.json should exist');
assert(packageJson.type === 'module', 'package.json should use ESM');
assert(packageJson.scripts?.dev === 'vite', 'package.json should define npm run dev');
assert(packageJson.scripts?.build === 'vite build', 'package.json should define npm run build');
assert(packageJson.devDependencies?.vite, 'package.json should include Vite');
assert(existsSync(stylesPath), 'src/styles.css should exist');
assert(existsSync(workflowPath), 'GitHub Pages deploy workflow should exist');
assert(readFileSync(viteConfigPath, 'utf8').includes("base: './'"), 'Vite should use relative asset paths for GitHub Pages');
assert(html.includes('<div id="app"></div>'), 'index.html should expose a Vite app root');
assert(html.includes('src="/src/main.js"'), 'index.html should load src/main.js');
assert(!html.includes('<style>'), 'index.html should not keep inline CSS');
assert(!html.includes('<script>'), 'index.html should not keep inline app JavaScript');
assert(main.includes('src="Home_many.png"'), 'home screenshot should be Home_many.png');
assert(main.includes("import './styles.css'"), 'main.js should import the stylesheet');
assert(main.includes('const ARTICLES = ['), 'article data should be defined in one ARTICLES array');
assert(main.includes('renderArticleTargets()'), 'clickable zones should be generated from article data');
assert(main.includes('id="backButton"'), 'demo should include a back button to reopen the article grid');

for (const [id, bias] of expectedArticles) {
  assert(existsSync(resolve(`public/${id}.png`)), `public/${id}.png should exist`);
  assert(main.includes(`id: '${id}'`), `${id} should be present in article data`);
  assert(main.includes(`image: '${id}.png'`), `${id} should open ${id}.png`);
  assert(main.includes(`bias: '${bias}'`), `${id} should be classified as ${bias}`);
}

assert(!html.includes('scenario-selector'), 'scenario selector should be removed');
assert(!main.includes('selectScenario('), 'scenario switching should be removed');
assert(!main.includes('Article.png'), 'single hard-coded article screenshot should be removed');
assert(main.includes('Government bias signal'), 'popup should still show the bias meter');
assert(existsSync(resolve('public/Home_many.png')), 'public/Home_many.png should exist');

console.log('Ondho demo smoke checks passed.');
