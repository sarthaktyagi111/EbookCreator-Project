// The SignupPage.jsx file is responsible for registering new users in your E-book Creator application and automatically logging them in after successful registration.

// It connects the registration form to the backend and updates the global authentication state with the response.
// 1. Main responsibilities of SignupPage.jsx
// - Accepts the user's name, email and password.
// - Manages registration form data using React state.
// - Sends registration details to the backend.
// - Receives a JWT token after successful registration.
// - Stores the newly registered user and token.
// - Updates authentication state using AuthContext.
// - Displays success or error notifications.
// - Redirects the user to the dashboard.



// Import useState to manage registration form data and loading state
import { useState } from "react";

// Link: Allows navigation between pages without a full page reload
// useNavigate: Allows programmatic navigation after registration
import { Link, useNavigate } from "react-router-dom";

// Import icons used in the registration form
import { Mail, Lock, User, BookOpen } from "lucide-react";

// Import toast for displaying success and error notifications
import toast from "react-hot-toast";

// Import reusable UI components
import InputField from "../UI/InputField.jsx.jsx";
import Button from "../UI/Button";

// Import the custom authentication hook to access AuthContext
import { useAuth } from "../../context/AuthContext";

// Import the configured Axios instance for making backend API requests
import axiosInstance from "../../utils/axiosinstance";

// Import centralized backend API endpoint paths
import { API_PATHS } from "../../utils/apipath";


const SignupPage = () => {

  // Store the registration details entered by the user.
  // Initially, all three input fields are empty.
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  // Track whether the registration process is currently in progress.
  // true means that an API request is being processed.
  const [isLoading, setIsLoading] = useState(false);

  // Extract the login function from AuthContext.
  // It will be used to automatically log in the user
  // after successful account creation.
  const { login } = useAuth();

  // Initialize navigation to redirect the user to the dashboard
  // after successful registration
  const navigate = useNavigate();


  // Common event handler for all registration input fields
  const handleChange = (e) => {

    // Preserve the existing values using the spread operator.

    // e.target.name identifies the input field being changed,
    // such as name, email or password.

    // e.target.value contains the latest value entered by the user.

    // Computed property names allow us to dynamically update
    // the corresponding field without modifying the other fields.
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };


  // Handle registration form submission
  const handleSubmit = async (e) => {

    // Prevent the browser's default form submission behavior
    // which would otherwise cause a full page reload
    e.preventDefault();

    // Enable the loading state before making the API request.
    // This displays a spinner and disables the submit button.
    setIsLoading(true);

    try {

      // Send the user's name, email and password to the
      // backend registration endpoint using an HTTP POST request.
      // The backend validates the information and creates an account.
      const response = await axiosInstance.post(
        API_PATHS.AUTH.REGISTER,
        formData
      );

      // The registration response already contains the new user and token.
      const { token, ...userData } = response.data;
      login(userData, token);


      // Display a success notification after account creation
      toast.success("Account created successfully");

      // Redirect the newly registered and authenticated user
      // directly to the dashboard
      navigate("/dashboard");

    } catch (error) {

      // Handle errors that occur during registration.

      // Display the backend error message if available,
      // otherwise display a default registration error.

      // Optional chaining prevents errors when response
      // or data is unavailable, such as during network failure.
      toast.error(
        error.response?.data?.message ||
        "Signup failed. Please try again."
      );

    } finally {

      // Reset the loading state regardless of whether
      // registration succeeds or fails.

      // This removes the loading spinner and enables
      // the submit button again.
      setIsLoading(false);
    }
  };


  return (

    // Main page container that occupies the full screen height
    // and centers the registration form vertically and horizontally
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">

      {/* Limit the maximum width of the registration section */}
      <div className="w-full max-w-md">

        {/* Application branding and registration heading */}
        <div className="text-center mb-8">

          {/* Circular container containing the application logo */}
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-violet-400 to-violet-500 rounded-full mb-4 shadow-md">

            <BookOpen className="w-8 h-8 text-white" />

          </div>

          {/* Main registration heading */}
          <h1 className="text-3xl font-bold text-slate-900">
            Create an Account
          </h1>

          {/* Short description of the registration page */}
          <p className="text-slate-600 mt-2">
            Start your journey of creating amazing eBooks today.
          </p>

        </div>


        {/* Card container that holds the registration form */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-8">

          {/* Execute handleSubmit whenever the form is submitted */}
          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* Full name input field.

                value connects the input to the formData state.

                onChange updates the corresponding state value.

                required prevents submission if the field is empty. */}
            <InputField
              label="Full Name"
              name="name"
              type="text"
              placeholder="John Doe"
              icon={User}
              value={formData.name}
              onChange={handleChange}
              required
            />


            {/* Email input field.

                type="email" enables basic browser-level
                email format validation. */}
            <InputField
              label="Email"
              name="email"
              type="email"
              placeholder="you@example.com"
              icon={Mail}
              value={formData.email}
              onChange={handleChange}
              required
            />


            {/* Password input field.

                type="password" hides the characters entered
                by the user.

                The placeholder informs the user about
                the expected minimum password length. */}
            <InputField
              label="Password"
              name="password"
              type="password"
              placeholder="Minimum 6 characters"
              icon={Lock}
              value={formData.password}
              onChange={handleChange}
              required
            />


            {/* Registration submit button.

                type="submit" triggers the form's onSubmit event.

                isLoading displays the loading spinner and disables
                the button while the registration process runs.

                This helps prevent repeated registration requests. */}
            <Button
              type="submit"
              className="w-full"
              isLoading={isLoading}
            >
              Create Account
            </Button>

          </form>


          {/* Provide a login page link for existing users */}
          <p className="text-center text-sm text-slate-600 mt-8">

            Already have an account?{' '}

            {/* Navigate to the login page without reloading
                the entire application */}
            <Link
              to="/login"
              className="text-violet-600 hover:text-violet-700 font-medium"
            >
              Sign In
            </Link>

          </p>

        </div>
      </div>
    </div>
  );
};


// Export SignupPage so that it can be imported in App.jsx
// and associated with the /signup route
export default SignupPage;