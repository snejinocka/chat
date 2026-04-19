const database = require("./database");

class MessagesController {
  async addMessage(req, res) {
    try {
      const { username, message, date } = req.body;
      const newMessage = await database.query(
        "INSERT INTO messages (username, message, message_date) values($1, $2, $3) RETURNING *",
        [username, message, date],
      );
      res.status(200).json({ status: "ok" });
    } catch (error) {
      res.status(500).json({ status: "neok" });
    }
  }

  async getMessageHistory(req, res) {
    try {
      const messagesArr = await database.query("SELECT * FROM messages");
      res.status(200).json(messagesArr.rows);
    } catch (error) {
      res.status(500).json({ status: "neok" });
    }
  }
}

module.exports = new MessagesController();
