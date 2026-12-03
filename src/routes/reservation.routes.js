const router = require("express").Router();
const controller = require("../controllers/reservation.controller");
const auth = require("../middlewares/auth");

router.use(auth);

router.get("/", controller.getAll);
router.get("/:id", controller.getById);
router.post("/", controller.create);
router.put("/:id", controller.update);
router.delete("/:id", controller.remove);

module.exports = router;