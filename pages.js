import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// На GitHub Pages у прямых ссылок должен быть свой вход в приложение.
const products = JSON.parse(readFileSync('dist/products.json', 'utf8'));
const routes = ['catalog', 'cart', 'order', 'contacts', 'sizes'];
for (const { id, number } of products) {
  routes.push('catalog/' + id, 'catalog/' + number);
}
for (const route of routes) {
  mkdirSync('dist/' + route, { recursive: true });
  copyFileSync('dist/index.html', 'dist/' + route + '/index.html');
}
copyFileSync('dist/index.html', 'dist/404.html');
writeFileSync('dist/.nojekyll', '');
