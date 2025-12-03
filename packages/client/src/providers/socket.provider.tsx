import { rpc } from "@client/lib/rpc";
import React from "react";

const SocketContext = React.createContext<WebSocket | null>(null);

export function SocketProvider({ children }: { children: React.ReactNode }) {
  return (
    <SocketContext.Provider value={rpc.ws.$ws()}>
      {children}
    </SocketContext.Provider>
  );
}

export function useSocket() {
  const context = React.useContext(SocketContext);

  if (!context) {
    throw new Error("useSocket must be used within a SocketProvider");
  }

  return context;
}
