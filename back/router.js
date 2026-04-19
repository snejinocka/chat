const Router = require("express");
const router = new Router();
const messageController = require("./controller");

router.post("/message", messageController.addMessage);
router.get("/messages", messageController.getMessageHistory);

module.exports = router;
