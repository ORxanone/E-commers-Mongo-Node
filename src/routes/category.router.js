const router = require("express").Router();
const categoryController = require("../constrollers/category.controller");
const validationMiddleware = require("../middlewares/validations.middleware");
const categoryValidation = require("../validations/category.validate");

router.post(
  "/",
  validationMiddleware(categoryValidation.createShema),
  categoryController.create
);
router.get("/", categoryController.nestedList);

module.exports = router;
