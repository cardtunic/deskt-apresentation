import ViewPage from "@client/pages/view/view.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: ViewPage,
});
