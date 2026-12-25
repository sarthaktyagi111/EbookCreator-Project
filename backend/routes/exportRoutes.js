// Import Express to create routes for exporting books
const express = require("express");
const router = express.Router();

// Import controller functions responsible for generating PDF and DOCX files
const { exportAsPDF, exportAsDocument } = require("../controllers/exportController");

// Import authentication middleware to ensure only logged-in users can export books
const { protect } = require("../middlewares/authMiddleware");

// Route to download a book in PDF format
// protect checks whether the user is logged in before calling the controller
router.get("/:id/pdf", protect, exportAsPDF);

// Route to download a book in DOCX (Word document) format
// protect ensures that only authenticated users can access this route
router.get("/:id/doc", protect, exportAsDocument);

// Export the router so it can be used in the main Express application
module.exports = router;