const Router = require("express");
const router = new Router();
const userController = require("./controller");

router.post("/message", userController.addMessage);

module.exports = router;
