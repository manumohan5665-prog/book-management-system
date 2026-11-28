const Book = require("../models/Book");

// Create a new book
const createBook = async (req, res) => {
    try {
        const {
            title,
            author,
            description,
            category,
            publishedYear
        } = req.body;

        // Validate required fields
        if (!title || !author || !category) {
            return res.status(400).json({
                success: false,
                message: "Title, author and category are required"
            });
        }

        // Create book
        const book = await Book.create({
            title,
            author,
            description,
            category,
            publishedYear,
            createdBy: req.user._id
        });

        res.status(201).json({
            success: true,
            message: "Book created successfully",
            book
        });

    } catch (error) {
        console.error("Create Book Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Server error while creating book"
        });
    }
};

// Get all books (Admin can view all, User can view their own)
const getBooks = async (req, res) => {
    try {
        let books;

        if (req.user.role === "Admin") {
            // Admin can view all books
            books = await Book.find()
                .populate("createdBy", "name email")
                .sort({ createdAt: -1 });
        } else {
            // User can view only their own books
            books = await Book.find({
                createdBy: req.user._id
            }).sort({ createdAt: -1 });
        }

        res.status(200).json({
            success: true,
            count: books.length,
            books
        });

    } catch (error) {
        console.error("Get Books Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Server error while fetching books"
        });
    }
};

// Update a book (only by the user who created it)
const updateBook = async (req, res) => {
    try {
        const {
            title,
            author,
            description,
            category,
            publishedYear
        } = req.body;

        // Find the book owned by the logged-in user
        const book = await Book.findOne({
            _id: req.params.id,
            createdBy: req.user._id
        });

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found or you are not authorized"
            });
        }

        // Update only provided fields
        if (title !== undefined) book.title = title;
        if (author !== undefined) book.author = author;
        if (description !== undefined) book.description = description;
        if (category !== undefined) book.category = category;
        if (publishedYear !== undefined) book.publishedYear = publishedYear;

        const updatedBook = await book.save();

        res.status(200).json({
            success: true,
            message: "Book updated successfully",
            book: updatedBook
        });

    } catch (error) {
        console.error("Update Book Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Server error while updating book"
        });
    }
};

// Delete a book (only by the user who created it)
const deleteBook = async (req, res) => {
  try {
    // Find and delete only the logged-in user's book
    const book = await Book.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user._id
    });

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found or you are not authorized"
      });
    }

    res.status(200).json({
      success: true,
      message: "Book deleted successfully"
    });

  } catch (error) {
    console.error("Delete Book Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Server error while deleting book"
    });
  }
};

module.exports = { createBook, getBooks, updateBook, deleteBook };