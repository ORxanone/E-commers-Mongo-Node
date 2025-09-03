const authController = require("../constrollers/auth.controller");
const validationMiddleware = require("../middlewares/validations.middleware");
const authValidation = require("../validations/auth.validations");

const router = require("express").Router();

router.post(
  "/login",
  validationMiddleware(authValidation.login),
  authController.logIn
);
router.post(
  "/register",
  validationMiddleware(authValidation.register),
  authController.register
);

module.exports = router;
