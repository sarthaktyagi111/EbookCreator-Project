// The ProfileDropdown.jsx file is a reusable React component that displays the logged-in user's profile information and provides options to view their profile or sign out of the application.

// - Displays the user's profile picture.
// - Displays the first letter of the user's name if a profile picture is unavailable.
// - Displays the user's name and email address.
// - Opens and closes the profile dropdown menu.
// - Navigates the user to the profile page.
// - Allows the user to log out.

// Import the downward arrow icon used in the profile dropdown button
import { ChevronDown } from "lucide-react";

// Import the React Router hook for navigating between pages
import { useNavigate } from "react-router-dom";

// Reusable component that displays the logged-in user's profile
// information and provides profile navigation and logout options
const ProfileDropdown = ({
  isOpen,
  onToggle,
  avatar,
  companyName,
  email,
  onLogout
}) => {

  // Initialize useNavigate to navigate to different pages
  // without reloading the entire website
  const navigate = useNavigate();

  return (

    // Relative positioning allows the dropdown menu to be
    // positioned absolutely with respect to this container
    <div className="relative">

      {/* Profile button: opens or closes the dropdown when clicked */}
      <button
        onClick={onToggle}
        className="flex items-center space-x-3 p-2 rounded-xl hover:bg-gray-50 transition-colors duration-200"
      >

        {/* Check whether the user has a profile picture */}
        {avatar ? (

          // If a profile picture exists, display it
          <img
            src={avatar}
            alt="Avatar"
            className="h-9 w-9 object-cover rounded-xl"
          />

        ) : (

          // If no profile picture exists, display the first
          // letter of the user's name as a default avatar
          <div className="h-8 w-8 bg-gradient-to-br from-violet-400 to-violet-500 rounded-xl flex items-center justify-center">

            <span className="text-white font-semibold text-sm">

              {/* Extract the first character and convert it to uppercase */}
              {companyName.charAt(0).toUpperCase()}

            </span>
          </div>
        )}

        {/* Display the user's name and email address.
            Hide this information on smaller mobile screens. */}
        <div className="hidden sm:block text-left">

          <p className="text-sm font-medium text-gray-900">
            {companyName}
          </p>

          <p className="text-xs text-gray-500">
            {email}
          </p>

        </div>

        {/* Downward arrow indicating that this button has a dropdown */}
        <ChevronDown className="h-4 w-4 text-gray-400" />

      </button>

      {/* Conditional rendering:
          Display the dropdown menu only when isOpen is true */}
      {isOpen && (

        // Dropdown menu positioned below the profile button
        // z-50 helps display it above other page elements
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">

          {/* Display the user's information inside the dropdown */}
          <div className="px-4 py-3 border-b border-gray-100">

            <p className="text-sm font-medium text-gray-900">
              {companyName}
            </p>

            <p className="text-xs text-gray-500">
              {email}
            </p>

          </div>

          {/* Navigate the user to the profile page when clicked */}
          <a
            onClick={() => navigate('/profile')}
            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer duration-200"
          >
            View Profile
          </a>

          {/* Logout section, visually separated from other options */}
          <div className="border-t border-gray-100 mt-2 pt-2">

            {/* Call the logout function received from the parent
                component when the user clicks Sign out */}
            <a
              href="#"
              onClick={onLogout}
              className="block px-4 py-2 text-sm text-red-600 hover:bg-gray-50 transition-colors"
            >
              Sign out
            </a>

          </div>

        </div>
      )}

    </div>
  );
};

// Export the component so it can be imported and reused
// inside Navbar.jsx or other components
export default ProfileDropdown;