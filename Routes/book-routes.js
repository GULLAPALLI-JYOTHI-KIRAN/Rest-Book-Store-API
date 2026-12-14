const express = require("express");

const Router = express.Router();

const {
  getAllBooks,
  getSingleBook,
  addNewBook,
  updateBook,
  deleteBook,
} = require("../Controllers/book-controller.js");

Router.get("/get", getAllBooks);

Router.get("/get/:id", getSingleBook);

Router.post("/add", addNewBook);

Router.put("/update/:id", updateBook);

Router.delete("/delete/:id", deleteBook);

module.exports = Router;
