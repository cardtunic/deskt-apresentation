import { join } from "@client/pages/view/view.queries";
import { useSocket } from "@client/providers/socket.provider";
import React, { useRef } from "react";
import * as schemas from "schemas";
import { parse } from "valibot";

export default function ViewPage() {
  const socket = useSocket();
  const mounted = useRef(false);

  const [currentSlide, setCurrentSlide] = React.useState(0);

  React.useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      join(socket);

      socket.onmessage = ({ data }) => {
        const event = parse(schemas.ws.message, JSON.parse(data));

        switch (event.event) {
          case "slide-setted":
            setCurrentSlide(event.slideIdx);
        }
      };
    }
  }, []);

  return <p>Slide {currentSlide}</p>;
}
