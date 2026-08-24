/**
 * Development helper: rebuild, restart the production server on port 4321, and
 * capture screenshots. Not part of the production build.
 *
 *   node scripts/preview.mjs [outputDir]
 */
import { spawn, spawnSync } from "node:child_process";
import net from "node:net";

const PORT = 4321;
const out = process.argv[2];

function run(command, args) {
  const result = spawnSync(command, args, { stdio: "inherit", shell: true });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

function portBusy() {
  return new Promise((resolve) => {
    const socket = net.connect({ port: PORT, host: "127.0.0.1" });
    socket.on("connect", () => {
      socket.destroy();
      resolve(true);
    });
    socket.on("error", () => resolve(false));
    setTimeout(() => {
      socket.destroy();
      resolve(false);
    }, 800);
  });
}

console.log("→ building");
run("npx", ["next", "build"]);

if (await portBusy()) {
  console.log("→ freeing port");
  spawnSync("powershell", [
    "-NoProfile",
    "-Command",
    `Get-NetTCPConnection -LocalPort ${PORT} -State Listen -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }`,
  ]);
  await new Promise((r) => setTimeout(r, 1500));
}

console.log("→ starting server");
const server = spawn("npx", ["next", "start", "-p", String(PORT)], {
  stdio: "ignore",
  shell: true,
  detached: false,
});

for (let i = 0; i < 40; i += 1) {
  if (await portBusy()) break;
  await new Promise((r) => setTimeout(r, 500));
}
await new Promise((r) => setTimeout(r, 1200));

console.log("→ capturing");
run("node", ["scripts/shots.mjs", ...(out ? [`"${out}"`] : [])]);

server.kill();
process.exit(0);
