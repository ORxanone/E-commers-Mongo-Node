const categoryService = require("../services/category.service");

const create = async (req, res, next) => {
  try {
    const result = await categoryService.create(req.body);

    res.status(200).send(result);
  } catch (error) {
    next(error);
  }
};

const nestedList = async (req, res, next) => {
  try {
    const result = await categoryService.nestedList();
    res.status(200).send(result);
  } catch (error) {
    next(error);
  }
};

const categoryController = {
  create,
  nestedList,
};

module.exports = categoryController;
