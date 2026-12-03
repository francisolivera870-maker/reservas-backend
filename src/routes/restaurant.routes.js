const router = require("express").Router();
const controller = require("../controllers/restaurant.controller");
const auth = require("../middlewares/auth");

router.get("/", controller.getAll);
router.get("/:id", controller.getById);
router.post("/", auth, controller.create);
router.put("/:id", auth, controller.update);
router.delete("/:id", auth, controller.remove);

module.exports = router;