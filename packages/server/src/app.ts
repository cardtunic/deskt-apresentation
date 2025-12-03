import { wsController } from "@server/controllers/ws.controller";
import env from "@server/env";
import { Hono } from "hono";
import { websocket } from "hono/bun";

export const app = new Hono().route("/api/ws", wsController);

export const server = Bun.serve({
  port: env.PORT,
  fetch: app.fetch,
  websocket: websocket,
});

console.log(`Server is up and running at port ${env.PORT}`);
