"use client";

import React from "react";
import { io, type Socket } from "socket.io-client";

interface SocketProviderProps {
  children?: React.ReactNode;
}

interface ISocketContext {
  sendMessage: (message: string) => void;
  messages: string[];
}

const SocketContext = React.createContext<ISocketContext | null>(null);

export const SocketProvider: React.FC<SocketProviderProps> = ({ children }) => {
  const [socket, setSocket] = React.useState<Socket | null>(null);
  const [messages, setMessages] = React.useState<string[]>([]);

  const sendMessage: ISocketContext["sendMessage"] = React.useCallback(
    (message) => {
      console.log("Sending message", message);

      if (socket) {
        socket.emit("event:message", { message });
      }
    },
    [socket]
  );

  const onMessageReceived = React.useCallback((msg: string) => {
    console.log("Received message", msg);

    const { message } = JSON.parse(msg) as { message: string };

    setMessages((prev) => [...prev, message]);
  }, []);

  React.useEffect(() => {
    const _socket = io("http://localhost:8000");

    _socket.on("message", onMessageReceived);

    setSocket(_socket);

    return () => {
      _socket.off("message", onMessageReceived);
      _socket.disconnect();
      setSocket(null);
    };
  }, []);

  return (
    <SocketContext.Provider value={{ sendMessage, messages }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => {
  const state = React.useContext(SocketContext);
  if (!state) {
    throw new Error("State is not defined");
  }
  return state;
};
