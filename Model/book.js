const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({
  title: {
    type: String,
    require: [true, "Book Title is required"],
    trim: true,
    max: [1000, "Book Title can not be 1000 characters"],
  },
  author: {
    type: String,
    require: [true, "Author is required"],
    trim: true,
  },
  year: {
    type: Number,
    require: [true, "Book publish  year is required"],
    min: [1000, "Year cannot be less than 1000"],
    max: [new Date().getFullYear(), "Year cannot be future date."],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Book", BookSchema);
