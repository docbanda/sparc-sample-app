// Sparc Cloud sample app: zero dependencies, listens on $PORT (default 8080)
const http = require("http");
const os = require("os");

const PORT = parseInt(process.env.PORT || "8080", 10);
const started = new Date();
let hits = 0;

function info(req) {
  return {
    app: process.env.APP_NAME || "sparc-sample-app",
    message: process.env.GREETING || "Hello from Sparc Cloud",
    version: process.env.APP_VERSION || "1.0.0",
    hostname: os.hostname(),
    node: process.version,
    port: PORT,
    started: started.toISOString(),
    uptime_seconds: Math.round(process.uptime()),
    hits,
    request: {
      method: req.method,
      url: req.url,
      host: req.headers.host,
      x_forwarded_for: req.headers["x-forwarded-for"] || null,
      x_forwarded_proto: req.headers["x-forwarded-proto"] || null,
      user_agent: req.headers["user-agent"] || null,
    },
  };
}

const server = http.createServer((req, res) => {
  const path = req.url.split("?")[0];

  if (path === "/healthz") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    return res.end("ok");
  }

  hits++;

  if (path === "/api/info") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(info(req), null, 2));
  }

  const d = info(req);
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(`<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${d.app}</title>
<style>
  body{font-family:system-ui,sans-serif;background:#0b1020;color:#e8ecf5;margin:0;display:grid;place-items:center;min-height:100vh}
  main{max-width:640px;padding:32px}
  h1{margin:0 0 4px} .ok{color:#3ddc97}
  table{width:100%;border-collapse:collapse;margin-top:20px}
  td{padding:8px 10px;border-bottom:1px solid #1f2a48} td:first-child{color:#8fa0c8;width:40%}
  code{background:#141c36;padding:2px 6px;border-radius:4px}
</style></head><body><main>
<h1>${d.message}</h1>
<p class="ok">&#9679; Running &middot; v${d.version}</p>
<table>
<tr><td>App</td><td>${d.app}</td></tr>
<tr><td>Container host</td><td>${d.hostname}</td></tr>
<tr><td>Listening on port</td><td>${d.port}</td></tr>
<tr><td>Requested host</td><td>${d.request.host}</td></tr>
<tr><td>Forwarded proto</td><td>${d.request.x_forwarded_proto || "-"}</td></tr>
<tr><td>Client IP (forwarded)</td><td>${d.request.x_forwarded_for || "-"}</td></tr>
<tr><td>Uptime</td><td>${d.uptime_seconds}s</td></tr>
<tr><td>Page hits</td><td>${d.hits}</td></tr>
</table>
<p>JSON: <code>/api/info</code> &middot; Health: <code>/healthz</code></p>
</main></body></html>`);
});

server.listen(PORT, "0.0.0.0", () => console.log(`Listening on ${PORT}`));
process.on("SIGTERM", () => server.close(() => process.exit(0)));
