// Servidor HTTP mínimo (Node puro, zero dependências) — fixture de teste do
// PRP-011 (agency, start/stop/logs). Escuta em process.env.PORT, responde
// 200 a qualquer rota (alvo de health-check) e loga continuamente para
// provar o stream de logs.
const http = require("node:http");

const port = Number(process.env.PORT) || 4300;

const server = http.createServer((req, res) => {
  console.log(`[echo-agent] ${req.method} ${req.url}`);
  res.writeHead(200, { "content-type": "text/plain" });
  res.end("ok\n");
});

server.listen(port, () => {
  console.log(`[echo-agent] listening on ${port}`);
});

setInterval(() => {
  console.log(`[echo-agent] heartbeat ${new Date().toISOString()}`);
}, 2000);

process.on("SIGTERM", () => {
  console.log("[echo-agent] SIGTERM recebido, encerrando");
  server.close(() => process.exit(0));
});
