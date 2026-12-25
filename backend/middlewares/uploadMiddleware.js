// Import multer to handle file uploads in Express
const multer = require("multer");

// Import path to work with file paths and file extensions
const path = require("path");

// Import fs (File System) to create and check folders
const fs = require("fs");

// Create uploads directory if it doesn't exist
const uploadDir = "uploads";

// Check whether the uploads folder already exists
if (!fs.existsSync(uploadDir)) {

  // If the folder doesn't exist, create it
  // recursive: true allows creation of parent folders if needed
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Set up storage engine for uploaded files
const storage = multer.diskStorage({

  // Decide where the uploaded image will be stored
  destination: function (req, file, cb) {

    // Save the uploaded file inside the uploads folder
    // cb(null, uploadDir) means no error and use this folder
    cb(null, uploadDir);
  },

  // Decide what name the uploaded file will have
  filename: function (req, file, cb) {

    // Generate a unique filename using:
    // fieldname + current timestamp + original file extension
    // Example: coverImage-1766400000000.jpg
    cb(
      null,
      `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`
    );
  },
});

// Function to check whether the uploaded file is an allowed image
function checkFileType(file, cb) {

  // Define the allowed image extensions and MIME types
  const filetypes = /jpeg|jpg|png|gif/;

  // Extract the file extension and convert it to lowercase
  // Example: photo.JPG becomes .jpg
  const extname = filetypes.test(
    path.extname(file.originalname).toLowerCase()
  );

  // Check the MIME type of the uploaded file
  // Example: image/jpeg, image/png
  const mimetype = filetypes.test(file.mimetype);

  // Allow the upload only if both checks pass
  if (mimetype && extname) {

    // No error, allow the file to be uploaded
    return cb(null, true);

  } else {

    // Reject the file if it is not an allowed image type
    cb("Error: Images Only!");
  }
}

// Initialize multer with the storage and validation settings
const upload = multer({

  // Use the storage engine defined above
  storage: storage,

  // Maximum allowed file size is 2MB
  limits: { fileSize: 2 * 1024 * 1024 },

  // Check the file type before accepting the upload
  fileFilter: function (req, file, cb) {
    checkFileType(file, cb);
  },

// Accept only one uploaded file with the field name "coverImage"
}).single("coverImage");

// Export the upload middleware so it can be used in bookRoutes.js
module.exports = upload;