const http = require("http");
const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const ROOT_DIR = __dirname;
const SERVER_DIR = path.join(ROOT_DIR, "server");
const WEB_HOST = "127.0.0.1";
const WEB_PORT_BASE = 5173;
const WEB_PORT_MAX = 5190;
const API_HEALTH_URL = "http://127.0.0.1:4000/api/health";
const NGROK_API_URL = "http://127.0.0.1:4040/api/tunnels";
const NGROK_PORT = 4000;
const NGROK_URL_FILE = path.join(ROOT_DIR, "ngrok-url.txt");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon"
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function parseCLIArgs(argv = []) {
  const out = { browser: "auto", ngrok: "on" };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = String(argv[i] || "").trim();
    if (arg === "--browser" && argv[i + 1]) {
      out.browser = String(argv[i + 1] || "auto").trim().toLowerCase();
      i += 1;
      continue;
    }
    if (arg.startsWith("--browser=")) {
      out.browser = String(arg.split("=")[1] || "auto").trim().toLowerCase();
      continue;
    }
    if (arg === "--ngrok" && argv[i + 1]) {
      out.ngrok = String(argv[i + 1] || "on").trim().toLowerCase();
      i += 1;
      continue;
    }
    if (arg.startsWith("--ngrok=")) {
      out.ngrok = String(arg.split("=")[1] || "on").trim().toLowerCase();
    }
  }
  return out;
}

function normalizeBrowserName(name = "auto") {
  const raw = String(name || "auto").trim().toLowerCase();
  if (["edge", "msedge", "microsoft-edge", "microsoft_edge"].includes(raw)) return "edge";
  if (["chrome", "google-chrome", "google_chrome", "croome"].includes(raw)) return "chrome";
  if (["brave", "brave-browser", "brave_browser"].includes(raw)) return "brave";
  return "auto";
}

function normalizeNgrokMode(mode = "on") {
  const raw = String(mode || "on").trim().toLowerCase();
  if (["off", "0", "false", "no", "n"].includes(raw)) return "off";
  return "on";
}

function browserCandidates() {
  const localAppData = process.env.LOCALAPPDATA || "";
  return {
    edge: [
      "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
      "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
    ],
    chrome: [
      "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
      "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
      localAppData ? path.join(localAppData, "Google\\Chrome\\Application\\chrome.exe") : ""
    ].filter(Boolean),
    brave: [
      "C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe",
      "C:\\Program Files (x86)\\BraveSoftware\\Brave-Browser\\Application\\brave.exe",
      localAppData ? path.join(localAppData, "BraveSoftware\\Brave-Browser\\Application\\brave.exe") : ""
    ].filter(Boolean)
  };
}

function findBrowserExecutable(browserName = "auto") {
  const requested = normalizeBrowserName(browserName);
  const candidates = browserCandidates();
  const order = requested === "auto"
    ? ["edge", "chrome", "brave"]
    : [requested, "edge", "chrome", "brave"];

  for (const name of order) {
    const list = candidates[name] || [];
    for (const exe of list) {
      try {
        if (fs.existsSync(exe)) return { name, exe };
      } catch {}
    }
  }
  return null;
}

async function isAPIUp() {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 2200);
    const resp = await fetch(API_HEALTH_URL, { method: "GET", cache: "no-store", signal: ctrl.signal });
    clearTimeout(timer);
    return resp.ok;
  } catch {
    return false;
  }
}

async function waitForAPI(maxMs = 25000) {
  const started = Date.now();
  while (Date.now() - started < maxMs) {
    if (await isAPIUp()) return true;
    await sleep(700);
  }
  return false;
}

async function readNgrokURL() {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 1800);
    const resp = await fetch(NGROK_API_URL, {
      method: "GET",
      cache: "no-store",
      signal: ctrl.signal
    });
    clearTimeout(timer);
    if (!resp.ok) return "";
    const payload = await resp.json().catch(() => ({}));
    const tunnels = Array.isArray(payload?.tunnels) ? payload.tunnels : [];
    const target = tunnels.find((t) => String(t?.public_url || "").startsWith("https://")
      && String(t?.config?.addr || "").includes(`:${NGROK_PORT}`))
      || tunnels.find((t) => String(t?.public_url || "").startsWith("https://"));
    return String(target?.public_url || "").trim();
  } catch {
    return "";
  }
}

async function waitForNgrok(maxMs = 30000) {
  const started = Date.now();
  while (Date.now() - started < maxMs) {
    const url = await readNgrokURL();
    if (url) return url;
    await sleep(700);
  }
  return "";
}

function startAPIProcess() {
  const outPath = path.join(SERVER_DIR, "api-prod.log");
  const errPath = path.join(SERVER_DIR, "api-prod.err.log");
  const out = fs.createWriteStream(outPath, { flags: "a" });
  const err = fs.createWriteStream(errPath, { flags: "a" });
  const proc = spawn(process.execPath, ["src/server.js"], {
    cwd: SERVER_DIR,
    stdio: ["ignore", "pipe", "pipe"]
  });
  proc.stdout.pipe(out);
  proc.stderr.pipe(err);
  proc.on("exit", (code) => {
    console.log(`[launcher] API finalizo (code=${code ?? "null"}).`);
  });
  return proc;
}

function startNgrokProcess() {
  const outPath = path.join(ROOT_DIR, "ngrok.log");
  const errPath = path.join(ROOT_DIR, "ngrok.err.log");
  const out = fs.createWriteStream(outPath, { flags: "a" });
  const err = fs.createWriteStream(errPath, { flags: "a" });
  const cmd = process.platform === "win32" ? "cmd" : "npm";
  const args = process.platform === "win32"
    ? ["/c", "npm", "exec", "ngrok", "http", String(NGROK_PORT)]
    : ["exec", "ngrok", "http", String(NGROK_PORT)];
  const proc = spawn(cmd, args, {
    cwd: ROOT_DIR,
    stdio: ["ignore", "pipe", "pipe"]
  });
  proc.stdout.pipe(out);
  proc.stderr.pipe(err);
  proc.on("exit", (code) => {
    console.log(`[launcher] ngrok finalizo (code=${code ?? "null"}).`);
  });
  return proc;
}

function resolveSafeFile(urlPath = "/") {
  const clean = decodeURIComponent(String(urlPath || "/").split("?")[0] || "/");
  const relative = clean === "/" ? "/index.html" : clean;
  const absolute = path.normalize(path.join(ROOT_DIR, relative));
  if (!absolute.startsWith(ROOT_DIR)) return null;
  return absolute;
}

function startWebServer(port) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const filePath = resolveSafeFile(req.url || "/");
      if (!filePath) {
        res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
        res.end("403");
        return;
      }
      fs.stat(filePath, (statErr, stat) => {
        if (statErr || !stat.isFile()) {
          res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
          res.end("404");
          return;
        }
        const ext = path.extname(filePath).toLowerCase();
        const type = MIME[ext] || "application/octet-stream";
        fs.readFile(filePath, (readErr, data) => {
          if (readErr) {
            res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
            res.end("500");
            return;
          }
          const headers = { "Content-Type": type };
          if (ext === ".html" || ext === ".js" || ext === ".css") headers["Cache-Control"] = "no-store";
          res.writeHead(200, headers);
          res.end(data);
        });
      });
    });

    server.once("error", reject);
    server.listen(port, WEB_HOST, () => resolve(server));
  });
}

async function startWebServerAutoPort() {
  let lastError = null;
  for (let port = WEB_PORT_BASE; port <= WEB_PORT_MAX; port += 1) {
    try {
      const server = await startWebServer(port);
      return { server, port };
    } catch (err) {
      lastError = err;
      if (err?.code === "EADDRINUSE") continue;
      throw err;
    }
  }
  throw lastError || new Error(`Sin puertos libres entre ${WEB_PORT_BASE} y ${WEB_PORT_MAX}`);
}

function openBrowser(url, preferredBrowser = "auto") {
  const selected = findBrowserExecutable(preferredBrowser);
  if (selected?.exe) {
    spawn(selected.exe, [url], {
      cwd: ROOT_DIR,
      detached: true,
      stdio: "ignore"
    }).unref();
    return selected;
  }
  spawn("cmd", ["/c", "start", "", url], {
    cwd: ROOT_DIR,
    detached: true,
    stdio: "ignore"
  }).unref();
  return { name: "default", exe: "" };
}

function killProcessTree(pid) {
  if (!pid) return;
  try {
    spawn("taskkill", ["/pid", String(pid), "/t", "/f"], { stdio: "ignore" });
  } catch {}
}

async function main() {
  const cli = parseCLIArgs(process.argv.slice(2));
  const ngrokMode = normalizeNgrokMode(cli.ngrok);
  let managedAPI = null;
  let managedNgrok = null;
  let webServer = null;
  let shuttingDown = false;

  const shutdown = (signal = "shutdown") => {
    if (shuttingDown) return;
    shuttingDown = true;
    console.log(`[launcher] Cerrando (${signal})...`);
    try {
      if (webServer) webServer.close();
    } catch {}
    if (managedAPI && managedAPI.pid) killProcessTree(managedAPI.pid);
    if (managedNgrok && managedNgrok.pid) killProcessTree(managedNgrok.pid);
    setTimeout(() => process.exit(0), 300);
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("exit", () => {
    if (managedAPI && managedAPI.pid) killProcessTree(managedAPI.pid);
    if (managedNgrok && managedNgrok.pid) killProcessTree(managedNgrok.pid);
  });

  const apiAlreadyUp = await isAPIUp();
  if (apiAlreadyUp) {
    console.log("[launcher] API ya estaba activa en :4000.");
  } else {
    console.log("[launcher] Iniciando API...");
    managedAPI = startAPIProcess();
  }

  const apiOk = await waitForAPI(25000);
  if (apiOk) {
    console.log("[launcher] API OK.");
  } else {
    console.log("[launcher] API no respondio a tiempo. Revisa server/api-prod.err.log");
  }

  if (ngrokMode === "on") {
    let ngrokURL = await readNgrokURL();
    if (ngrokURL) {
      console.log(`[launcher] ngrok ya activo: ${ngrokURL}`);
    } else {
      console.log("[launcher] Iniciando ngrok...");
      managedNgrok = startNgrokProcess();
      ngrokURL = await waitForNgrok(30000);
    }
    if (ngrokURL) {
      console.log(`[launcher] ngrok URL: ${ngrokURL}`);
      console.log(`[launcher] Webhook Meta: ${ngrokURL}/api/meta/whatsapp/webhook`);
      try {
        fs.writeFileSync(NGROK_URL_FILE, `${ngrokURL}\n`, "utf8");
      } catch {}
    } else {
      console.log("[launcher] ngrok no respondio a tiempo. Revisa ngrok.err.log");
    }
  } else {
    try {
      if (fs.existsSync(NGROK_URL_FILE)) fs.unlinkSync(NGROK_URL_FILE);
    } catch {}
  }

  try {
    const webInfo = await startWebServerAutoPort();
    webServer = webInfo.server;
    const webURL = `http://${WEB_HOST}:${webInfo.port}/index.html`;
    console.log(`[launcher] Web lista en ${webURL}`);
    const browser = openBrowser(webURL, cli.browser);
    console.log(`[launcher] Navegador: ${browser.name}${browser.exe ? ` (${browser.exe})` : ""}`);
  } catch (err) {
    console.error(`[launcher] No se pudo iniciar servidor web local: ${err?.message || err}`);
    shutdown("web_error");
    return;
  }
}

main().catch((err) => {
  console.error(`[launcher] Error fatal: ${err?.message || err}`);
  process.exit(1);
});
