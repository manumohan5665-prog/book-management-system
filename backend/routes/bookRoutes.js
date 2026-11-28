const express = require("express");
const router = express.Router();

const { createBook, getBooks, updateBook, deleteBook } = require("../controllers/bookController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// Add book - User only
router.post("/", protect, authorizeRoles("User"), createBook);

// Get books - Admin sees all, User sees own
router.get("/", protect, getBooks);

// Update book - User only
router.put("/:id", protect, authorizeRoles("User"), updateBook);

// Delete book - User only
router.delete("/:id", protect, authorizeRoles("User"), deleteBook);

module.exports = router;