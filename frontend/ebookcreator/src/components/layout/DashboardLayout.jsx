// The DashboardLayout.jsx file is a reusable layout component responsible for providing a common user interface to different dashboard pages in your E-Book Creator project.

// Its main responsibilities are:
// - Displaying the common navigation header.
// - Displaying the application logo and name.
// - Displaying the logged-in user's profile picture.
// - Managing the opening and closing of the profile dropdown.
// - Providing logout functionality.
// - Rendering different pages using the children prop.
// - Managing the scrolling behavior of the main content.
// 1. Why do we need DashboardLayout?
// Suppose your project has multiple pages, such as Dashboard, Book Editor and Profile Settings.

// Instead of writing the same header and profile dropdown separately in every page, we create a reusable layout component.



// React hooks for managing component state and side effects
import { useState, useEffect } from "react";

// Icon used as the application logo
import { Album } from "lucide-react";

// Link allows navigation between pages without reloading the website
import { Link } from "react-router-dom";

// Custom authentication hook used to access logged-in user
// information and authentication-related functions
import { useAuth } from "../../context/AuthContext";

// Reusable component responsible for displaying the user's
// profile dropdown menu
import ProfileDropdown from "./ProfileDropdown";

// Base URL of the backend server
// Used to construct the complete URL for uploaded profile images
import { BASE_URL } from "../../utils/apiPaths";


// =====================================================
// DASHBOARD LAYOUT COMPONENT
// =====================================================

// This component provides a common layout for different dashboard pages.
//
// Props:
// children    -> Represents the page content wrapped inside DashboardLayout.
// noMainStyle -> Determines whether the default styling of the
//                main content area should be disabled.
//
// By default, noMainStyle is false, meaning the default
// main content styling will be applied.

const DashboardLayout = ({ children, noMainStyle = false }) => {

    // Retrieve the currently logged-in user's information
    // and logout function from the authentication context.
    //
    // user contains details such as name, email and avatar.
    // logout is used to log the user out of the application.

    const { user, logout } = useAuth();


    // =====================================================
    // PROFILE DROPDOWN STATE
    // =====================================================

    // Controls whether the profile dropdown menu is visible.
    //
    // false -> Dropdown is closed.
    // true  -> Dropdown is open.
    //
    // Initially false because the dropdown should remain
    // closed when the dashboard first loads.

    const [profileDropdownOpen, setProfileDropdownOpen] =
        useState(false);


    // =====================================================
    // CONSTRUCT USER AVATAR URL
    // =====================================================

    // A user's profile image can be stored in two possible ways:
    //
    // 1. As a complete external URL, such as:
    //    https://example.com/profile.jpg
    //
    // 2. As a relative path returned by our backend, such as:
    //    /uploads/profile.jpg
    //
    // If the avatar already starts with "http", use it directly.
    //
    // Otherwise, attach the backend's BASE_URL to create
    // the complete image URL.
    //
    // replace(/\\/g, '/') converts Windows-style backslashes
    // into forward slashes so the path works as a URL.
    //
    // Optional chaining (?.) prevents errors if user
    // or user.avatar does not exist.

    const avatarUrl = user?.avatar?.startsWith("http")
        ? user.avatar
        : user?.avatar &&
          `${BASE_URL}/backend${user.avatar}`.replace(/\\/g, "/");


    // =====================================================
    // CLOSE PROFILE DROPDOWN ON OUTSIDE CLICK
    // =====================================================

    // We use useEffect because adding an event listener
    // to the browser's document is a side effect.
    //
    // This allows us to automatically close the profile dropdown
    // when a click reaches the document.

    useEffect(() => {

        // Function executed whenever a click event
        // reaches the document.
        const handleClickOutside = () => {

            // If the dropdown is currently open,
            // close it by updating the state.
            if (profileDropdownOpen) {
                setProfileDropdownOpen(false);
            }

        };

        // Register a click event listener on the entire document.
        // This allows us to detect clicks across the webpage.
        document.addEventListener("click", handleClickOutside);


        // Cleanup function:
        //
        // Removes the previously registered event listener
        // before the effect runs again or the component unmounts.
        //
        // This prevents unnecessary or duplicate event listeners.

        return () =>
            document.removeEventListener("click", handleClickOutside);

    }, [profileDropdownOpen]);

    // The effect runs on mounting and whenever profileDropdownOpen
    // changes, so the event listener uses the latest dropdown state.


    // =====================================================
    // DASHBOARD LAYOUT USER INTERFACE
    // =====================================================

    return (

        // Outer container occupies the entire screen height.
        // flex enables a flexible layout.
        // bg-gray-50 provides the dashboard background color.

        <div className="flex h-screen bg-gray-50">

            {/* flex-1 allows this container to occupy available space.
                flex-col arranges the header and main content vertically. */}

            <div className="flex-1 flex flex-col">


                {/* ============ DASHBOARD HEADER ============ */}

                {/* This header remains common across all pages
                    that use DashboardLayout.

                    sticky top-0 keeps it positioned at the top.
                    z-30 helps keep it above other content.
                */}

                <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 h-16 flex items-center justify-between px-6 sticky top-0 z-30">


                    {/* ============ LEFT SIDE: LOGO AND NAME ============ */}

                    <div className="flex items-center space-x-4">

                        {/* Clicking the logo or application name
                            navigates the user back to the dashboard.

                            Link is preferred over an anchor tag
                            for internal React Router navigation
                            because it avoids a complete page reload.
                        */}

                        <Link
                            className="flex items-center space-x-3"
                            to="/dashboard"
                        >

                            {/* Container for application logo */}
                            <div className="h-8 w-8 bg-gradient-to-br from-violet-400 to-violet-500 rounded-lg flex items-center justify-center">

                                <Album className="w-5 h-5 text-white" />

                            </div>

                            {/* Application name */}
                            <span className="text-black font-bold text-lg">
                                AI eBook Creator
                            </span>

                        </Link>

                    </div>


                    {/* ============ RIGHT SIDE: USER PROFILE ============ */}

                    <div className="flex items-center space-x-3">

                        {/* ProfileDropdown is a child component
                            responsible for displaying the user's
                            avatar and profile menu.

                            DashboardLayout manages its state
                            and passes the required information as props.
                        */}

                        <ProfileDropdown

                            // Determines whether the dropdown is visible.
                            isOpen={profileDropdownOpen}


                            // Callback function executed when the user
                            // clicks the profile dropdown toggle button.
                            onToggle={(e) => {

                                // Prevent the click event from bubbling
                                // up to parent elements and the document.
                                //
                                // Without this, the document-level click
                                // listener could also handle the avatar click
                                // and interfere with dropdown toggling.

                                e.stopPropagation();


                                // Reverse the current dropdown state.
                                //
                                // If closed, open it.
                                // If open, close it.

                                setProfileDropdownOpen(
                                    !profileDropdownOpen
                                );

                            }}


                            // Pass the user's profile image URL.
                            // If unavailable, pass an empty string.
                            avatar={avatarUrl ? avatarUrl : ""}


                            // Pass the user's name.
                            // Use an empty string if unavailable.
                            companyName={user?.name || ""}


                            // Pass the logged-in user's email address.
                            email={user?.email || ""}


                            // Pass the logout function to ProfileDropdown.
                            // When the user clicks Logout inside the dropdown,
                            // this function can be executed.
                            onLogout={logout}

                        />

                    </div>

                </header>


                {/* ============ MAIN PAGE CONTENT ============ */}

                {/* The main section displays whatever content is
                    passed inside the DashboardLayout component.

                    If noMainStyle is false:
                    - flex-1 occupies the remaining available space.
                    - overflow-auto enables scrolling when necessary.

                    If noMainStyle is true:
                    - Do not apply these default classes.
                    - Allow the individual page to manage its own layout.
                */}

                <main className={noMainStyle ? "" : "flex-1 overflow-auto"}>

                    {/* Render the content received from the parent component */}
                    {children}

                </main>

            </div>

        </div>

    );

};


// Export DashboardLayout so that other pages can import
// and reuse this common layout component.

export default DashboardLayout;