#!/usr/bin/env node
// dato402-mcp: zero-dependency stdio bridge to the dato402 remote MCP server.
// Reads JSON-RPC messages (one per line) from stdin, forwards them to
// https://dato402.com/mcp (Streamable HTTP) and writes the responses to stdout.
// Logs go to stderr only; stdout is reserved for the MCP protocol.

import { createInterface } from "node:readline";

const URL_MCP = process.env.DATO402_MCP_URL || "https://dato402.com/mcp";
const VERSION = "1.0.0";
let protocolo = null;

const log = (...a) => process.stderr.write(`[dato402-mcp] ${a.join(" ")}\n`);
const enviar = (msg) => process.stdout.write(JSON.stringify(msg) + "\n");

async function reenviar(mensaje) {
  const cabeceras = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    "User-Agent": `dato402-mcp-stdio/${VERSION}`,
  };
  if (protocolo) cabeceras["Mcp-Protocol-Version"] = protocolo;
  const r = await fetch(URL_MCP, { method: "POST", headers: cabeceras, body: JSON.stringify(mensaje), signal: AbortSignal.timeout(120000) });
  if (r.status === 202 || r.status === 204) return null;
  const tipo = r.headers.get("content-type") || "";
  const texto = await r.text();
  if (tipo.includes("text/event-stream")) {
    // Por si el servidor responde en SSE: une los campos data: de cada evento
    return texto.split(/\n\n+/).map((ev) => ev.split("\n").filter((l) => l.startsWith("data:")).map((l) => l.slice(5).trim()).join(""))
      .filter(Boolean).map((d) => JSON.parse(d));
  }
  if (!texto) return null;
  return JSON.parse(texto);
}

function errorPara(mensaje, texto) {
  const lista = Array.isArray(mensaje) ? mensaje : [mensaje];
  return lista.filter((m) => m && m.id !== undefined && m.method)
    .map((m) => ({ jsonrpc: "2.0", id: m.id, error: { code: -32603, message: `dato402 remote unavailable: ${texto}` } }));
}

const lineas = createInterface({ input: process.stdin, crlfDelay: Infinity });
const pendientes = new Set();

lineas.on("line", (linea) => {
  if (!linea.trim()) return;
  let mensaje;
  try { mensaje = JSON.parse(linea); } catch { enviar({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }); return; }
  const tarea = (async () => {
    try {
      const respuesta = await reenviar(mensaje);
      if (respuesta == null) return;
      for (const r of Array.isArray(respuesta) ? respuesta : [respuesta]) {
        if (r?.result?.protocolVersion) protocolo = r.result.protocolVersion;
        enviar(r);
      }
    } catch (e) {
      log("error:", e.message);
      for (const r of errorPara(mensaje, e.message)) enviar(r);
    }
  })();
  pendientes.add(tarea);
  tarea.finally(() => pendientes.delete(tarea));
});

lineas.on("close", async () => { await Promise.allSettled([...pendientes]); process.exit(0); });
log(`bridge ready -> ${URL_MCP}`);
