const errorModdleware = (err, req, res, next) => {
  console.log("err: ", err);
  if (!err.statusCode || err.statusCode === 500) {
    console.log(err);
    return res.status(500).send({ error: "Internal server Error" });
  }

  res.status(err.statusCode).send({ error: err.message });
};

module.exports = errorModdleware;
