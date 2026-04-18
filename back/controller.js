const database = require("./database");

class MessagesController {
  async addMessage(req, res) {
    try {
      const { username, message } = req.body;
      const newMessage = await database.query(
        "INSERT INTO messages (username, message) values($1, $2) RETURNING *",
        [username, message],
      );
      res.status(200).json({ status: "ok" });
    } catch (error) {
      res.status(500).json({ status: "neok" });
    }
  }

  async getMessageHistory(req, res) {}
}

module.exports = new MessagesController();
