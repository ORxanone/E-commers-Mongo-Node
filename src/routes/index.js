const router = require("express").Router();
const authRouter = require("./auth.router");
const userRouter = require("./user.router");
const categoryRouter = require("./category.router");

router.use("/auth", authRouter);
router.use("/user", userRouter);
router.use("/category", categoryRouter);

module.exports = router;
