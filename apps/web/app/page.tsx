"use client";

import { useState } from "react";
import { useSocket } from "../context/SocketProvider";

import styles from "./page.module.css";

export default function Home() {
  const { sendMessage, messages } = useSocket();

  const [message, setMessage] = useState("");

  return (
    <div>
      <div className={styles["messages-container"]}>
        <h1>Messages</h1>
        {messages.map((message) => (
          <div key={message}>{message}</div>
        ))}
      </div>
      <div>
        <input
          className={styles["chat-input"]}
          placeholder="Message"
          type="text"
          onChange={(e) => setMessage(e.target.value)}
          value={message}
        />
        <button
          onClick={() => {
            sendMessage(message);

            setMessage("");
          }}
          className={styles["chat-button"]}
          disabled={message.length === 0}
        >
          Send
        </button>
      </div>
    </div>
  );
}
