// models/Book.js
const mongoose = require("mongoose"); // Library used to work with MongoDB

// Structure of ONE chapter
const chapterSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true, // Every chapter must have a title
  },
  description: {
    type: String,
    default: "", // Empty if no description is given
  },
  content: {
    type: String,
    default: "", // The actual text of the chapter
  },
});

// Structure of ONE book
const bookSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId, // Stores a user's unique ID
      required: true, // Every book must belong to a user
      ref: "User", // This ID points to the User model
    },
    title: {
      type: String,
      required: true, // Book must have a title
    },
    subtitle: {
      type: String,
      default: "", // Optional
    },
    author: {
      type: String,
      required: true, // Book must have an author name
    },
    coverImage: {
      type: String, // Stores the image path or link, not the image itself
      default: "",
    },
    chapters: [chapterSchema], // A list of chapters stored inside the book
    status: {
      type: String,
      enum: ["draft", "published"], // Only these two values are allowed
      default: "draft", // A new book starts as a draft
    },
  },
  { timestamps: true } // Automatically adds createdAt and updatedAt
);

// Create the "Book" model and export it for use in other files
module.exports = mongoose.model("Book", bookSchema);