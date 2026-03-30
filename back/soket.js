const ws = require("ws");

const wss = new ws.Server(
  {
    port: 5000,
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

  console.log(wss.clients);
};
