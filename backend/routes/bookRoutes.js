// Import Express to create and manage API routes
const express = require("express");

// Create a separate router to handle all book-related routes
const router = express.Router();

// Import all book controller functions
// These functions contain the actual logic for CRUD operations
const {
  createBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
  updateBookCover,
} = require("../controllers/bookController");

// Import protect middleware
// It checks whether the user is logged in by verifying their JWT token
const { protect } = require("../middlewares/authMiddleware");

// Import upload middleware
// It handles uploading the book cover image
const upload = require("../middlewares/uploadMiddleware");

// Apply protect middleware to all routes in this file
// This means every book-related API requires the user to be logged in
router.use(protect);

// POST /api/books -> Create a new book
// GET  /api/books -> Get all books belonging to the logged-in user
router.route("/")
  .post(createBook)
  .get(getBooks);

// GET    /api/books/:id -> Get a particular book using its ID
// PUT    /api/books/:id -> Update an existing book
// DELETE /api/books/:id -> Delete a particular book
router.route("/:id")
  .get(getBookById)
  .put(updateBook)
  .delete(deleteBook);

// PUT /api/books/cover/:id -> Update the cover image of a book
// First, upload middleware handles the image upload
// Then, updateBookCover controller updates the book's cover information
router.route("/cover/:id")
  .put(upload, updateBookCover);

// Export the router so it can be used in the main server file (server.js)
module.exports = router;