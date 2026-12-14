const Book = require("../Model/book.js");

const getAllBooks = async (req, res) => {
  try {
    const allBooks = await Book.find({});

    if (allBooks) {
      res.status(200).json({
        sucess: true,
        message: "Fetched All Books",
        data: allBooks,
      });
    } else {
      res.status(404).json({
        sucess: true,
        message: "No Books Found",
      });
    }
  } catch (e) {
    console.log("Error Log :", e);
    res.status(500).json({
      sucess: false,
      message: "Something went wrong.Try again !",
    });
  }
};

const getSingleBook = async (req, res) => {
  try {
    const SingleBook = await Book.findById({ _id: req.params.id });
    console.log(SingleBook);

    if (!SingleBook) {
      res.status(404).json({
        sucess: true,
        message: `No Book Found with this ID ${req.params.id}`,
      });
    } else {
      res.status(200).json({
        sucess: true,
        message: "Single Book Fetched successfully",
        data: SingleBook,
      });
    }
  } catch (e) {
    console.log("Error Log :", e);
    res.status(500).json({
      sucess: false,
      message: "Something went wrong.Try again !",
    });
  }
};

const addNewBook = async (req, res) => {
  try {
    const newAddBookBody = req.body;
    const newlyAddedBook = await Book.create(newAddBookBody);

    if (newAddBookBody) {
      res.status(201).json({
        sucess: true,
        message: "Book Added successfully",
        data: newlyAddedBook,
      });
    }
  } catch (e) {
    console.log("Error Log :", e);
    res.status(500).json({
      sucess: false,
      message: "Something went wrong.Try again !",
    });
  }
};

const updateBook = async (req, res) => {
  try {
    const BookId = req.params.id;
    const updateSingleBook = await Book.findByIdAndUpdate(
      { _id: BookId },
      { $set: { ...req.body } },
      { new: true },
    );

    if (!updateSingleBook) {
      res.status(404).json({
        sucess: true,
        message: "No Book found or updated",
      });
    }
    res.status(200).json({
      sucess: true,
      message: "Book Updated successfully",
      data: updateSingleBook,
    });
  } catch (e) {
    console.log("Error Log :", e);
    res.status(500).json({
      sucess: false,
      message: "Something went wrong.Try again !",
    });
  }
};

const deleteBook = async (req, res) => {
  try {
    const BookId = req.params.id;
    const DeleteSingleBook = await Book.findByIdAndDelete({ _id: BookId });

    if (!DeleteSingleBook) {
      res.status(200).json({
        sucess: true,
        message: "No Deleted or Not Found",
      });
    }
    res.status(200).json({
      sucess: true,
      message: "Book deleted successfully",
      data: DeleteSingleBook,
    });
  } catch (e) {
    console.log("Error Log :", e);
    res.status(500).json({
      sucess: false,
      message: "Something went wrong.Try again !",
    });
  }
};

module.exports = {
  getAllBooks,
  getSingleBook,
  addNewBook,
  updateBook,
  deleteBook,
};
