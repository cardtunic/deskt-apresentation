import type { JoinMessage } from "schemas";

export function join(socket: WebSocket) {
  socket.send(JSON.stringify({ event: "join" } as JoinMessage));
}
