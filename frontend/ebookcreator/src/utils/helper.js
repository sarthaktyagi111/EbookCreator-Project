// This helper.js file in your frontend utils folder contains reusable validation functions.

// Its purpose is to validate user input, such as email and password, before sending data to the backend.
// Function to validate the email entered by the user
export const validateEmail = (email) => {

  // Regular expression to check whether the email has a valid format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Check whether the user has entered an email
  if (!email) return "Email is required";

  // Check whether the entered email follows the correct email format
  if (!emailRegex.test(email)) return "Please enter a valid email address";

  // Return an empty string if the email is valid
  return "";
};


// Function to validate the password entered by the user
export const validatePassword = (password) => {

  // Check whether the user has entered a password
  if (!password) return "Password is required";

  // Ensure that the password contains at least 6 characters
  if (password.length < 6) return "Password must be at least 6 characters";

  // Return an empty string if the password is valid
  return "";
};