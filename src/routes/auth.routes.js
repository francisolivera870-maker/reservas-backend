const router = require("express").Router();
const controller = require("../controllers/auth.controller");
const validateBody = require("../middlewares/validate");

router.post("/register", validateBody(["name", "email", "password"]), controller.register);
router.get("/verify/:token", controller.verifyEmail);
router.post("/login", validateBody(["email", "password"]), controller.login);

module.exports = router;