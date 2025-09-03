const bcrypt = require("bcrypt");

const test = async () => {
  const password = "123456";
  const hashedPassword = bcrypt.hash(password, 10);
  console.log(hashedPassword);
  console.log("-----------------");
  const hashedPassword2 = bcrypt.hashSync(password, 10);
  console.log(hashedPassword2);

  console.log("----------------- Compare");
};

test();
