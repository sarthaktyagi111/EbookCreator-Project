// The InputField.jsx file inside your ui folder is a reusable React component used to create input fields with consistent styling, labels, optional icons and configurable HTML input properties.

// Similar to your Button.jsx component, it helps avoid repeatedly writing the same HTML and Tailwind CSS classes throughout your E-book Creator project.
// 1. Purpose of InputField.jsx in your project
// You can use this component for:
// - Email and password fields on the Login page.
// - Name, email and password fields on the Registration page.
// - Book title and author name fields.
// - Profile information fields.
// - Book search fields.



// Import React for creating the reusable component
import React from 'react';

// Reusable InputField component that supports a label,
// an optional icon and standard HTML input attributes
const InputField = ({
  icon: Icon,
  label,
  name,
  ...props
}) => {

  return (

    // Main container that provides vertical spacing
    // between the label and the input field
    <div className="space-y-2">

      {/* Display the label above the input field.

          htmlFor connects the label with the input having
          the same id, allowing the user to focus the input
          by clicking on its label. */}
      <label
        htmlFor={name}
        className="block text-sm font-medium text-gray-700"
      >
        {label}
      </label>

      {/* Relative positioning creates a reference container
          for positioning the icon inside the input field. */}
      <div className="relative">

        {/* Conditional rendering:
            Display the icon only if an icon prop is provided. */}
        {Icon && (

          // Position the icon on the left side of the input.

          // inset-y-0 and items-center vertically center the icon.

          // pointer-events-none allows clicks on the icon area
          // to pass through to the input field beneath it.
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">

            {/* Render the icon received from the parent component */}
            <Icon className="w-4 h-4 text-gray-400" />

          </div>
        )}

        {/* Actual HTML input element used to accept user input */}
        <input

          // Connect the input with its corresponding label
          id={name}

          // Identify the input field while handling form data
          name={name}

          // Forward additional props such as type, placeholder,
          // value, onChange, required and disabled to the input
          {...props}

          // Apply common Tailwind CSS styling to the input field.

          // If an icon is present, add extra left padding (pl-10)
          // to prevent input text from overlapping with the icon.
          className={`
            w-full h-11 px-3 py-2
            border border-gray-200 rounded-xl
            bg-white text-gray-900 placeholder-gray-400
            focus:outline-none focus:ring-2
            focus:ring-violet-500 focus:border-transparent
            transition-all duration-200
            ${Icon ? "pl-10" : ""}
          `}
        />

      </div>
    </div>
  );
};

// Export InputField so it can be imported and reused
// in Login, Register, Profile and other pages
export default InputField;