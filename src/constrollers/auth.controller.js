const authService = require("../services/auth.service");

const logIn = async(req, res, next) => {
  try {
    let result = await authService.logIn(req.body);
    return res.status(200).send(result);
  } catch (error) {
    next(error);
  }
};

const register = async (req, res, next) => {
  try {
    let result = await authService.register(req.body);
    res.status(200).send(result);
  } catch (error) {
    next(error);
  }
};

const authController = {
  logIn,
  register,
};

module.exports = authController;
