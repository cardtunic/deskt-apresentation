import { server } from "@server/app";
import { PRESENTATION_ROOM } from "@server/constants";
import type { ServerWebSocket } from "bun";
import { Hono } from "hono";
import { upgradeWebSocket } from "hono/bun";
import type { SendOptions } from "hono/ws";
import { ok, Result } from "neverthrow";
import * as schemas from "schemas";
import { toJson, vParse } from "utils";

export const wsController = new Hono().get(
  "/",
  upgradeWebSocket((c) => {
    console.log("[Websocket] Upgrade attempt...");

    return {
      onMessage(event, ws) {
        const rawWs = ws.raw as ServerWebSocket;

        const sendWs = Result.fromThrowable(
          (
            source: string | ArrayBuffer | Uint8Array<ArrayBuffer>,
            options?: SendOptions
          ) => ws.send(source, options)
        );

        ok(event.data.toString())
          .andTee((data) =>
            console.log("[Websocket] Event data received:", data)
          )
          .andThen(toJson)
          .andThen(vParse(schemas.ws.message))
          .andTee((message) =>
            console.log(
              "[Websocket] Message received:",
              JSON.stringify(message)
            )
          )
          .andThen((message) => {
            switch (message.event) {
              case "set-current-slide":
                server.publish(
                  PRESENTATION_ROOM,
                  JSON.stringify({
                    event: "slide-setted",
                    slideIdx: message.slideIdx,
                  } as schemas.ws.SlideSettedMessage)
                );

                break;

              case "join":
                rawWs.subscribe(PRESENTATION_ROOM);

                sendWs(
                  JSON.stringify({
                    event: "joined",
                  } as schemas.ws.JoinResponse)
                );
            }

            return ok();
          });
      },
      onClose(event, ws) {
        console.log("Connection closed:");
        console.dir(event, { depth: null });
        console.dir(ws, { depth: null });
      },
      onError(evt, ws) {
        console.log("Error:");
        console.dir(evt, { depth: null });
        console.dir(ws, { depth: null });
      },
    };
  })
);
