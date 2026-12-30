// Dropdown.jsx is a reusable UI component that displays a small menu containing multiple actions when the user clicks a button or an icon.

// In your E-Book Creator project, this component can be used for:
// - Profile menu: View Profile, Settings, Logout.
// - Book actions: Edit Book, Delete Book, View Book.
// - Export options: Download as PDF, Download as DOCX.
// - Chapter actions: Edit Chapter, Delete Chapter, Generate Content with AI.



import React, { useEffect, useRef, useState } from "react";

// Reusable dropdown component used to display a menu of actions
// trigger: Element that opens or closes the dropdown
// children: Menu items displayed inside the dropdown

const Dropdown = ({ trigger, children }) => {

  // Stores whether the dropdown menu is open or closed
  // Initially, the dropdown is hidden
  const [isOpen, setIsOpen] = useState(false);

  // Reference to the main dropdown container
  // Used to detect whether the user clicks outside the dropdown
  const dropdownRef = useRef(null);

  useEffect(() => {

    // Function executed whenever the user clicks on the document
    const handleClickOutside = (event) => {

      // Check whether the dropdown exists and whether
      // the clicked element is outside the dropdown container
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {

        // Close the dropdown when the user clicks outside it
        setIsOpen(false);
      }
    };

    // Register an event listener to detect mouse clicks
    // anywhere on the webpage
    document.addEventListener("mousedown", handleClickOutside);

    // Cleanup function:
    // Remove the event listener when the component unmounts
    // This prevents unnecessary listeners and memory leaks
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };

  }, []); // Empty dependency array: run setup when component mounts

  return (

    // Main container for the dropdown trigger and menu
    // Relative positioning allows the menu to be positioned
    // with respect to this container
    <div
      className="relative inline-block text-left"
      ref={dropdownRef}
    >

      {/* Clicking the trigger toggles the dropdown open or closed */}
      <div onClick={() => setIsOpen(!isOpen)}>
        {trigger}
      </div>

      {/* Display the dropdown menu only when isOpen is true */}
      {isOpen && (

        <div
          // Position the dropdown below and to the right of the trigger
          className="absolute right-0 z-20 mt-2 w-56 origin-top-right rounded-lg bg-white shadow-lg border border-slate-200 focus:outline-none"

          // Accessibility attributes that describe the menu
          // to assistive technologies such as screen readers
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="menu-button"
          tabIndex="-1"
        >

          {/* Container for all the dropdown menu items */}
          <div className="py-1" role="none">

            {/* Render the menu items passed by the parent component */}
            {children}

          </div>

        </div>
      )}
    </div>
  );
};


// Reusable component representing an individual dropdown menu item
// children: Text or icon displayed inside the item
// onClick: Function executed when the item is clicked

export const DropdownItem = ({ children, onClick }) => {

  return (

    // Each dropdown item is represented by a clickable button
    <button

      // Execute the function received from the parent component
      onClick={onClick}

      // Apply styling and hover effects using Tailwind CSS
      className="flex items-center w-full px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 text-left"

      // Identifies the button as an item inside a menu
      role="menuitem"
      tabIndex="-1"
    >

      {/* Display the text and icons passed to the menu item */}
      {children}

    </button>
  );
};

// Export the main dropdown component for use in other files
export default Dropdown;