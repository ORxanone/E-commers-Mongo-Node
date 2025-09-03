const mongoose = require("mongoose");
const config = require("./index");

mongoose
  .connect(config.db.databaseURL)
  .then(() => {
    console.log("Database is connected");
  })
  .catch((err) => console.log("Database Connection FAILED", err));
