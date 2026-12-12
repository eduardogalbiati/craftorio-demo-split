import http from 'node:http';
import { homePage, resultPage } from './src/page.js';

const port = Number(process.env.PORT || 4317);

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${port}`);
  const send = (status, html) => {
    res.writeHead(status, { 'content-type': 'text/html; charset=utf-8' });
    res.end(html);
  };
  if (url.pathname === '/') return send(200, homePage(Object.fromEntries(url.searchParams)));
  if (url.pathname === '/split') return send(200, resultPage(Object.fromEntries(url.searchParams)));
  return send(404, 'Not found');
});

server.listen(port, () => console.log(`listening on http://localhost:${port}`));
