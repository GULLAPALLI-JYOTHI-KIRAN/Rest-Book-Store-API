require("dotenv").config();

const express = require("express");
const app = express();

const BookRouter = require("./Routes/book-routes.js");

const ConnectDB = require("./Database/db.js");

const PORT = process.env.PORT || 3000;
const DBURL = process.env.DBURL;
ConnectDB(DBURL);

app.use(express.json());

app.use("/api/Books/", BookRouter);

app.listen(PORT, () => {
  console.log(`server is listen on the port ${PORT}`);
});
