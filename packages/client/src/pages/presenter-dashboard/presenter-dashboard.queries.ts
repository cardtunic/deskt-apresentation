import type * as schemas from "schemas";

export function changeSlide(socket: WebSocket, slideIdx: number) {
  socket.send(
    JSON.stringify({
      event: "set-current-slide",
      slideIdx,
    } as schemas.ws.SetCurrentSlideMessage)
  );
}
