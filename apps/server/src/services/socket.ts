import { Server } from "socket.io";
import { Redis } from "ioredis";

const pub = new Redis({
  host: "localhost",
  port: 6379,
  username: "default",
  password: "",
});

const sub = new Redis({
  host: "localhost",
  port: 6379,
  username: "default",
  password: "",
});

class SocketService {
  private io: Server;

  constructor() {
    console.log("Socket Service initialized");
    this.io = new Server({
      cors: {
        allowedHeaders: ["*"],
        methods: ["*"],
        origin: "*",
      },
    });

    sub.subscribe("MESSAGES");
  }

  public initListeners() {
    const io = this.io;

    console.log("Listeners initialized");
    io.on("connection", (socket) => {
      console.log("Client connected", socket.id);

      socket.on("event:message", async ({ message }: { message: string }) => {
        console.log("Client sent message", message);
        // io.emit("event:message", {message});

        await pub.publish("MESSAGES", JSON.stringify({ message }));
      });
    });

    sub.on("message", (channel, message) => {
      console.log("Received message from Redis", message);
      if (channel === "MESSAGES") {
        io.emit("message", message);
      }
    });
  }

  getIO() {
    return this.io;
  }
}

export default SocketService;
