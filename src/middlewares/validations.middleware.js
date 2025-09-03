const { ValidationError } = require("../utils/error.utils");

const validationMiddleware = (shema) => {
  return (req, res, next) => {
    let validate = shema?.validate(req.body);
    if (validate.error)
      return next(new ValidationError(validate.error?.details?.[0]?.message));

    next();
  };
};

module.exports = validationMiddleware;
