
const Book = require("../models/Book");

// @desc    Create a new book
// @route   POST /api/books
// @access  Private (Only logged-in users can create books)
const createBook = async (req, res) => {
  try {
    // Extract book details sent by the frontend from the request body
    const { title, author, subtitle, chapters } = req.body;

    // Check whether title and author are provided
    // If either is missing, return a 400 Bad Request error
    if (!title || !author) {
      return res.status(400).json({ message: "Please provide title and author" });
    }

    // Create a new book document in MongoDB
    const book = await Book.create({

      // Store the ID of the currently logged-in user
      // This helps identify who owns this book
      userId: req.user._id,

      // Store the book details provided by the frontend
      title,
      author,
      subtitle,
      chapters,
    });

    // Send the newly created book as a response
    // 201 means the resource was successfully created
    res.status(201).json(book);

  } catch (error) {
    // If any server/database error occurs, return a 500 response
    res.status(500).json({ message: "Server error" });
  }
};


// @desc    Get all books for a user
// @route   GET /api/books
// @access  Private (Only logged-in users can access their books)
const getBooks = async (req, res) => {
  try {
    // Find all books in MongoDB that belong to the logged-in user
    // userId is matched with the current user's ID
    const books = await Book.find({ userId: req.user._id })

      // Sort books by creation date in descending order
      // -1 means newest books will appear first
      .sort({ createdAt: -1 });

    // Return all the books found
    // 200 means the request was successful
    res.status(200).json(books);

  } catch (error) {
    // Handle any error while fetching books
    res.status(500).json({ message: "Server error" });
  }
};


// @desc    Get a single book by ID
// @route   GET /api/books/:id
// @access  Private (Only logged-in users can access this route)
const getBookById = async (req, res) => {
  try {
    // Get the book ID from the URL and search for that book in MongoDB
    // req.params.id contains the ID passed in the URL
    const book = await Book.findById(req.params.id);

    // If no book exists with the given ID, return a 404 error
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    // Check whether the requested book belongs to the logged-in user
    // Convert both MongoDB IDs into strings before comparing them
    // This prevents users from accessing another user's book
    if (book.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized to view this book" });
    }

    // If the book exists and belongs to the user, return its details
    res.status(200).json(book);

  } catch (error) {
    // Handle any error while searching for the book
    res.status(500).json({ message: "Server error" });
  }
};


// @desc    Update a book
// @route   PUT /api/books/:id
// @access  Private (Only logged-in users can update their books)
const updateBook = async (req, res) => {
  try {
    // Find the book using the ID received from the URL
    const book = await Book.findById(req.params.id);

    // If the book does not exist, return a 404 error
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    // Check whether the book belongs to the currently logged-in user
    // Only the owner is allowed to update the book
    if (book.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized to update this book" });
    }

    // Find the book again and update its details using the data from req.body
    // req.body contains the new information sent by the frontend
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,

      // new: true returns the updated document instead of the old document
      { new: true }
    );

    // Return the updated book details
    res.status(200).json(updatedBook);

  } catch (error) {
    // Handle any error that occurs during the update operation
    res.status(500).json({ message: "Server error" });
  }
};


// @desc    Delete a book
// @route   DELETE /api/books/:id
// @access  Private (Only logged-in users can delete their books)
const deleteBook = async (req, res) => {
  try {
    // Find the book using its ID from the URL
    const book = await Book.findById(req.params.id);

    // If the requested book does not exist, return a 404 error
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    // Check whether the book belongs to the logged-in user
    // A user cannot delete another user's book
    if (book.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized to delete this book" });
    }

    // Delete the book document from MongoDB
    await book.deleteOne();

    // Send a success message after deleting the book
    res.status(200).json({ message: "Book deleted successfully" });

  } catch (error) {
    // Handle any error that occurs during deletion
    res.status(500).json({ message: "Server error" });
  }
};


// @desc    Update a book's cover image
// @route   PUT /api/books/cover/:id
// @access  Private (Only logged-in users can update their book covers)
const updateBookCover = async (req, res) => {
  try {
    // Find the book using the ID received from the URL
    const book = await Book.findById(req.params.id);

    // If the book does not exist, return a 404 error
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    // Check whether the book belongs to the logged-in user
    // Only the owner can change the cover image
    if (book.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized to update this book" });
    }

    // Check whether Multer successfully received an uploaded image
    if (req.file) {

      // Store the uploaded image path in the book's coverImage field
      // req.file.path contains the location where Multer saved the image
      book.coverImage = `/${req.file.path}`;

    } else {

      // If no image was uploaded, return a 400 Bad Request error
      return res.status(400).json({ message: "No image file provided" });
    }

    // Save the updated book document in MongoDB
    const updatedBook = await book.save();

    // Return the updated book details
    res.status(200).json(updatedBook);

  } catch (error) {
    // Handle any error during the cover image update
    res.status(500).json({ message: "Server error" });
  }
};


// Export all controller functions
// These functions can now be imported and used inside bookRoutes.js
module.exports = {
  createBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
  updateBookCover,
};
