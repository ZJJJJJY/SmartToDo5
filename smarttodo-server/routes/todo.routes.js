/**
 * Todo routes.
 */
const express = require("express");
const TodoController = require("../controllers/TodoController");
const auth = require("../middleware/auth");

const router = express.Router();

router.use(auth);
router.get("/", TodoController.list);
router.post("/", TodoController.create);
router.put("/:id", TodoController.update);
router.delete("/:id", TodoController.delete);
router.patch("/:id/toggle", TodoController.toggle);

module.exports = router;
