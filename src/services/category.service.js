const Category = require("../models/Category.model");
const { NotFoundError } = require("../utils/error.utils");

const create = async (params) => {
  const category = new Category(params);
  await category.save();

  return category;
};

const nestedList = async () => {
  let list = await Category.find().sort({ order: 1 }).lean();

  let result = list
    .filter((item) => !item.parentId)
    .map((item) => subCategories(list, item));

  return result;
};

const update = async (id, params) => {
  //   let category = await Category.findById(id);
  //   if (!category) {
  //     throw new NotFoundError("Category is Not Found");
  //   }
  //   const updateCategory = await Category.updateOne({ _id: id }, params);
  //   return updateCategory;


  //  ----  2nd Solutions ----
    let category = await Category.findByIdAndUpdate(id, params, { new: true });
    if (!category) throw new NotFoundError("Category is Not Found");
    return category;


  //    ----- 3th Solutions  -----
//   const category = await Category.findById(id);

//   if (!category) throw new NotFoundError("Category is Not Found");

//   for (const [key, value] of Object.entries(category)) {
//     category[key] = value;
//   }

//   await category.save();
};

const subCategories = (list, category) => {
  const children = list
    .filter((item) => item.parentId?.toString() === category._id.toString())
    .map((item) => subCategories(list, item));

  return {
    ...category,
    children: children.length ? children : undefined,
  };
};

const categoryService = {
  nestedList,
  create,
};

module.exports = categoryService;
