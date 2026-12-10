import { createServer } from "vite";
import { spawn } from "node:child_process";

const server = await createServer({ configFile: "vite.config.ts", server: { port: 5190, strictPort: true } });
await server.listen();
console.log("[vite] ready on 5190");

const child = spawn(process.execPath, ["scripts/record.mjs"], {
  stdio: "inherit",
  env: {
    ...process.env,
    PORT: "5190",
    PLAYWRIGHT_CORE: "D:/workbuddy_project/video/tools/record/node_modules/playwright-core",
  },
});
const code = await new Promise((res) => child.on("exit", res));
await server.close();
console.log("[vite] closed, record exit =", code);
