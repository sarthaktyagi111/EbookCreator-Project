// Store all backend API endpoint URLs in one central place
// These paths are used by the frontend to communicate with the backend

export const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export const API_PATHS = {

  // API endpoints related to user authentication and profile management
  AUTH: {
    REGISTER: "/api/auth/register",       // Register a new user
    LOGIN: "/api/auth/login",             // Login an existing user
    GET_PROFILE: "/api/auth/profile",     // Get the logged-in user's profile
    UPDATE_PROFILE: "/api/auth/profile",  // Update the user's profile
  },

  // API endpoints for creating and managing books
  BOOKS: {
    CREATE_BOOK: "/api/books",            // Create a new book
    GET_BOOKS: "/api/books",              // Get all books of the user
    GET_BOOK_BY_ID: "/api/books",         // Get a specific book using its ID
    UPDATE_BOOK: "/api/books",            // Update book details or content
    DELETE_BOOK: "/api/books",            // Delete a book
    UPDATE_COVER: "/api/books",           // Update the book's cover image
  },

  // API endpoints for AI-powered book generation features
  AI: {
    GENERATE_OUTLINE: "/api/ai/generate-outline", // Generate a book outline using AI
    GENERATE_CHAPTER_CONTENT: "/api/ai/generate-chapter-content", // Generate chapter content using AI
  },

  // API endpoints for downloading books in different formats
  EXPORT: {
    PDF: "/api/export",                   // Export a book as a PDF file
    DOC: "/api/export",                   // Export a book as a DOCX file
  },
};