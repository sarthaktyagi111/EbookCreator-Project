// The LoginPage.jsx file is responsible for authenticating existing users and allowing them to access their E-book Creator dashboard.

// This component connects your frontend login form with your backend authentication APIs. It also works with AuthContext.jsx to manage the user's login session throughout the application.
// 1. Main responsibilities of LoginPage.jsx
// - Accepts the user's email and password.
// - Stores input values using React state.
// - Sends login credentials to the backend.
// - Receives the JWT token after successful authentication.
// - Fetches the user's profile information.
// - Updates the global authentication state through AuthContext.
// - Displays success or error notifications.
// - Redirects authenticated users to the dashboard.



// Import useState to manage form data and loading state
import { useState } from "react";

// Link: Used for navigation without reloading the entire page
// useNavigate: Used for programmatic navigation after login
import { Link, useNavigate } from "react-router-dom";

// Import icons used in the login form
import { Mail, Lock, BookOpen } from "lucide-react";

// Import toast for displaying success and error notifications
import toast from "react-hot-toast";

// Import reusable UI components
import InputField from "../UI/InputField.jsx.jsx";
import Button from "../UI/Button";

// Import custom authentication hook to access AuthContext
import { useAuth } from "../../context/AuthContext";

// Import the configured Axios instance for making backend API requests
import axiosInstance from "../../utils/axiosinstance";

// Import centralized API endpoint paths
import { API_PATHS } from "../../utils/apipath";


const LoginPage = () => {

  // Store the email and password entered by the user.
  // Initially, both input fields are empty.
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  // Track whether the login process is currently in progress
  const [isLoading, setIsLoading] = useState(false);

  // Extract the login function from AuthContext.
  // This function updates global authentication state
  // and stores the user's information and JWT token.
  const { login } = useAuth();

  // Initialize the navigation function for redirecting
  // the user after successful login
  const navigate = useNavigate();


  // Handle changes in both email and password input fields
  const handleChange = (e) => {

    // Spread the previous form values to preserve other fields.

    // e.target.name identifies which input field was changed.

    // e.target.value contains the latest value entered by the user.

    // Computed property names allow us to dynamically update
    // either the email or password using a single function.
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };


  // Handle login form submission
  const handleSubmit = async (e) => {

    // Prevent the browser's default form submission behavior
    // which would otherwise cause a full page reload
    e.preventDefault();

    // Indicate that the login process has started
    setIsLoading(true);

    try {

      // Send the user's email and password to the backend
      // authentication API using an HTTP POST request
      const response = await axiosInstance.post(
        API_PATHS.AUTH.LOGIN,
        formData
      );

      // Extract the JWT token returned by the backend
      // after successful authentication
      const { token } = response.data;


      // Fetch the authenticated user's profile information
      // from the protected profile API endpoint
      const profileResponse = await axiosInstance.get(
        API_PATHS.AUTH.GET_PROFILE,
        {

          // Attach the newly received JWT token to the
          // Authorization header so the backend can verify
          // the user's identity
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );


      // Call the login function defined in AuthContext.

      // Pass the user's profile information and JWT token
      // to update the global authentication state.

      // Based on your AuthContext implementation, it also
      // stores the authentication information in localStorage.
      login(profileResponse.data, token);


      // Display a success notification
      toast.success("login successfull");

      // Redirect the authenticated user to the dashboard
      navigate("/dashboard");

    } catch (error) {

      // Clear localStorage if any error occurs during login
      localStorage.clear();

      // Display the error message returned by the backend.

      // Optional chaining prevents errors if response or
      // data is unavailable, for example during network failure.

      // If the backend does not provide an error message,
      // display a default login failure message.
      toast.error(
        error.response?.data?.message ||
        "Login failed. Please try again."
      );

    } finally {

      // This block executes whether login succeeds or fails.
      // Reset the loading state after the request completes.
      setIsLoading(false);

    }
  };


  return (

    // Main page container that occupies the full screen height
    // and centers the login form horizontally and vertically
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">

      {/* Limit the maximum width of the login section */}
      <div className="w-full max-w-md">

        {/* Login page heading and application branding */}
        <div className="text-center mb-8">

          {/* Circular application logo container */}
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-violet-400 to-violet-500 rounded-full mb-4 shadow-md">

            <BookOpen className="w-8 h-8 text-white" />

          </div>

          {/* Main login page heading */}
          <h1 className="text-3xl font-bold text-slate-900">
            Welcome Back
          </h1>

          {/* Short description of the login page */}
          <p className="text-slate-600 mt-2">
            Sign in to continue to your eBook dashboard.
          </p>

        </div>


        {/* Card container that holds the login form */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-8">

          {/* Call handleSubmit whenever this form is submitted */}
          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* Reusable email input field.

                value connects the input to React state.

                onChange updates the state whenever the user types.

                required prevents submission if the field is empty. */}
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


            {/* Reusable password input field.

                type="password" hides the characters entered
                by the user for privacy. */}
            <InputField
              label="Password"
              name="password"
              type="password"
              placeholder="Enter your password"
              icon={Lock}
              value={formData.password}
              onChange={handleChange}
              required
            />


            {/* Submit button for the login form.

                type="submit" triggers the form's onSubmit event.

                w-full makes the button occupy the full width
                of the form container. */}
            <Button
              type="submit"
              className="w-full"
            >
              Sign In
            </Button>

          </form>


          {/* Navigation link for users who do not have an account */}
          <p className="text-center text-sm text-slate-600 mt-8">

            Don't have an account?{" "}

            {/* React Router Link navigates to the signup page
                without requiring a full browser page reload */}
            <Link
              to="/signup"
              className="text-violet-600 hover:text-violet-700 font-medium"
            >
              Sign Up
            </Link>

          </p>

        </div>
      </div>
    </div>
  );
};


// Export LoginPage so it can be used in App.jsx
// while defining the application's login route
export default LoginPage;