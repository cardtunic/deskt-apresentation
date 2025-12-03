import { hc } from "hono/client";
import { type Rpc } from "server/rpc";

export const rpc = hc<Rpc>(location.origin).api;
export const socket = rpc.ws.$ws();
