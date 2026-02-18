const router = require("express").Router();
const auth = require("../middleware/auth_middleware");
const todosController = require("../controllers/todosController");

// все /api/todos защищены
router.use(auth);

router.get("/stats", todosController.stats);
router.get("/", todosController.getAll);
router.get("/:id", todosController.getOne);

router.post("/", todosController.create);
router.put("/:id", todosController.update);
router.delete("/:id", todosController.remove);
router.patch("/:id/toggle", todosController.toggle);

module.exports = router;
