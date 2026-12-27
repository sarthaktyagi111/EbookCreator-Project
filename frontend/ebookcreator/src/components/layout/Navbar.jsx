// The Navbar.jsx file is responsible for displaying the navigation bar at the top of your AI eBook Creator application.

// It provides a common navigation area through which users can navigate different sections of your website and access authentication-related features


// Import React hooks
import { useState, useEffect } from "react";

// Import useAuth to access authentication-related data
// such as user, logout and isAuthenticated
import { useAuth } from "../../context/AuthContext";

// ProfileDropdown component displays user profile information
import ProfileDropdown from "./ProfileDropdown";

// Import icons from lucide-react
import { Menu, X, BookOpen, LogOut } from "lucide-react";

// BASE_URL is used to create the complete URL of the user's avatar
import { BASE_URL } from "../../utils/apipath";

const Navbar = () => {

  // Get user information and authentication functions
  // from AuthContext
  const { user, logout, isAuthenticated } = useAuth();


  // Controls whether the mobile navigation menu is open or closed
  // false = closed, true = open
  const [isOpen, setIsOpen] = useState(false);


  // Controls whether the profile dropdown is open or closed
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);


  // Create the complete avatar URL
  // If avatar already contains an HTTP URL, use it directly
  // Otherwise, attach BASE_URL and backend path to it
  const avatarUrl = user?.avatar && user.avatar.startsWith('http')
          ? user.avatar
          : user?.avatar && `${BASE_URL}/backend${user.avatar}`.replace(/\\/g, '/');


  // Navigation links displayed in the Navbar
  // href represents the section ID where the link will navigate
  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "Testimonials", href: "#testimonials" },
  ];


  // useEffect runs when profileDropdownOpen changes
  // It is used to close the profile dropdown when clicking outside
  useEffect(() => {

    // Function that executes whenever the user clicks anywhere
    // on the document
    const handleClickOutside = () => {

      // If the profile dropdown is open, close it
      if (profileDropdownOpen) {
        setProfileDropdownOpen(false);
      }
    };


    // Add a click event listener to the entire document
    document.addEventListener("click", handleClickOutside);


    // Cleanup function
    // Removes the event listener when the effect runs again
    // or when the Navbar component is removed
    return () => document.removeEventListener("click", handleClickOutside);

  }, [profileDropdownOpen]);


  return (
    <header>

      <div className="max-w-5xl mx-auto px-6 lg:px-8">

        <div className="flex items-center justify-between h-16">

          {/* LOGO AND PROJECT NAME */}
          {/* Clicking the logo takes the user to the homepage */}
          <a href="/" className="flex items-center space-x-2.5 group">

            <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/20 group-hover:shadow-violet-500/40 transition-all duration-300 group-hover:scale-105">

              {/* Book icon */}
              <BookOpen className="w-5 h-5 text-white" />

            </div>

            <span className="text-xl font-semibold text-gray-900 tracking-tight">
              AI eBook Creator
            </span>

          </a>


          {/* DESKTOP NAVIGATION */}
          {/* hidden = hidden on small screens */}
          {/* lg:flex = visible as flex on large screens */}
          <nav className="hidden lg:flex items-center space-x-1">

            {/* Loop through all navigation links */}
            {navLinks.map((link) => (

              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-violet-600 rounded-lg hover:bg-violet-50/50 transition-all duration-200"
              >
                {link.name}
              </a>

            ))}

          </nav>


          {/* AUTHENTICATION BUTTONS AND PROFILE SECTION */}
          {/* Only visible on large screens */}
          <div className="hidden lg:flex items-center space-x-3">

            {/* Check whether the user is logged in */}
            {isAuthenticated ? (

              // If logged in, show ProfileDropdown component
              <ProfileDropdown

                // Controls dropdown visibility
                isOpen={profileDropdownOpen}

                // Called when the user clicks the profile button
                onToggle={(e) => {

                  // Prevent click from propagating to document
                  // so the outside-click handler does not close it
                  e.stopPropagation();

                  // Toggle dropdown state
                  setProfileDropdownOpen(!profileDropdownOpen);
                }}

                // Pass user's avatar
                avatar={avatarUrl ? avatarUrl : ""}

                // Pass user's name
                companyName={user?.name || ""}

                // Pass user's email
                email={user?.email || ""}

                // Pass user's role
                userRole={user?.role || ""}

                // Call logout when user clicks logout
                onLogout={() => {
                  console.log("logout");
                  logout();
                }}

              />

            ) : (

              // If user is not logged in, show Login and Get Started
              <>
                <a href="/login" className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-50 transition-all duration-200">
                  Login
                </a>

                <a href="/signup" className="px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-violet-400 to-purple-500 hover:from-violet-700 hover:to-purple-700 rounded-lg shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 transition-all duration-200 hover:scale-105">
                  Get Started
                </a>
              </>

            )}

          </div>


          {/* MOBILE MENU BUTTON */}
          {/* Visible only on smaller screens */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all duration-200"
          >

            {/* If menu is open show X icon */}
            {/* Otherwise show hamburger Menu icon */}
            {isOpen
              ? <X className="h-5 w-5"/>
              : <Menu className="h-5 w-5"/>
            }

          </button>

        </div>

      </div>


      {/* MOBILE NAVIGATION MENU */}
      {/* This section is rendered only when isOpen is true */}
      {isOpen && (

        <div className="lg:hidden bg-white border-gray-200 animate-in slide-in-from-top duration-200">

          {/* Mobile navigation links */}
          <nav className="px-4 py-4 space-y-1">

            {navLinks.map((link) => (

              <a
                key={link.name}
                href={link.href}
                className="block px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:text-violet-600 hover:bg-violet-50/50 transition-all duration-200"
              >
                {link.name}
              </a>

            ))}

          </nav>


          {/* MOBILE AUTHENTICATION SECTION */}
          <div className="px-4 py-4 border-t border-gray-100">

            {/* Check whether the user is logged in */}
            {isAuthenticated ? (

              // If logged in, display user details and logout button
              <div className="space-y-3">

                {/* User profile information */}
                <div className="flex items-center space-x-3 px-2">

                  {/* Display first letter of user's name as avatar */}
                  <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center">

                    <span className="text-white font-semibold text-sm">
                      {user?.name?.charAt(0).toUpperCase()}
                    </span>

                  </div>

                  {/* User name and email */}
                  <div>

                    <div className="text-sm font-medium text-gray-900">
                      {user?.name}
                    </div>

                    <div className="text-xs text-gray-500">
                      {user?.email}
                    </div>

                  </div>

                </div>


                {/* Logout button */}
                <button
                  onClick={() => logout()}
                  className="w-full px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
                >

                  <LogOut className="h-5 w-5"/>
                  Sign Out

                </button>

              </div>

            ) : (

              // If not logged in, show Login and Get Started buttons
              <div className="space-y-2">

                <a href="/login" className="block text-center px-4 py-2.5 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all duration-200">
                  Login
                </a>

                <a href="/signup" className="block text-center px-4 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 rounded-lg shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 transition-all duration-200">
                  Get Started
                </a>

              </div>

            )}

          </div>

        </div>

      )}

    </header>
  );
};

export default Navbar;
