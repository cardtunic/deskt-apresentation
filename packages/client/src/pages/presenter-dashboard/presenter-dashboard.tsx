import { Button } from "@client/components/ui/button";
import { changeSlide } from "@client/pages/presenter-dashboard/presenter-dashboard.queries";
import { join } from "@client/pages/view/view.queries";
import { useSocket } from "@client/providers/socket.provider";
import React from "react";
import * as schemas from "schemas";
import { parse } from "valibot";

export default function PresenterDashboard() {
  const socket = useSocket();
  const [currentSlide, setCurrentSlide] = React.useState(0);

  const mounted = React.useRef(false);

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

  return (
    <div>
      <Button onClick={() => changeSlide(socket, currentSlide + 1)}>
        Click
      </Button>
      <p>Slide {currentSlide}</p>
    </div>
  );
}
