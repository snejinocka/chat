const ws = require("ws");
const express = require("express");
const messageRouter = require("./router");
const cors = require("cors");

const WEBSOCKETPORT = 5000;
const HTTPPORT = 8000;

const wss = new ws.Server(
  {
    port: WEBSOCKETPORT,
  },
  () => console.log("server start on 5000 port"),
);

wss.on("connection", function connection(ws) {
  ws.on("message", function (message) {
    message = JSON.parse(message);
    sending(message);
  });
});

const sending = (message) => {
  wss.clients.forEach((client) => {
    client.send(JSON.stringify(message));
  });
};

const app = express();
app.use(express.json());
app.use(cors());
app.use("/api", messageRouter);

app.listen(HTTPPORT, () => console.log("http server start"));
