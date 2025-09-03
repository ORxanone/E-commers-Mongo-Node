const express = require("express");
const app = express();
const cors = require("cors");
const path = require("path");

const config = require("./config");
require("./config/database");
const router = require("./routes");
const errorModdleware = require("./middlewares/error.middleware");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const publicPath = path.resolve(__dirname, "../public");

app.use(express.static(publicPath));
app.use("/api", router);
app.use(errorModdleware);

app.listen(config.port, () => {
  console.log(`Server is running on port ${config.port}`);
});
