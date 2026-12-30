// SelectField is a reusable React UI component used to create dropdown selection fields throughout your E-Book Creator application.

// Instead of repeatedly writing HTML <select> elements and applying Tailwind CSS to them, you can use this single component wherever a dropdown is required.

// In your E-Book Creator project, it can be used for selecting:
// - Book genre: Fiction, Non-fiction, Fantasy, Mystery.
// - Writing tone: Professional, Casual, Formal.
// - Target audience: Children, Students, Adults.
// - Book language: English, Hindi, French.
// - Export format: PDF, DOCX.
// - Chapter length: Short, Medium, Long.


import React from 'react';

// Reusable dropdown component used across the E-Book Creator project
// It allows users to select an option from a predefined list

const SelectField = ({ icon: Icon, label, name, options, ...props }) => {
  return (

    // Container for the label and dropdown field
    <div className="space-y-2">

      {/* Display the label above the dropdown */}
      {/* htmlFor connects the label with the select element's id */}
      <label
        htmlFor={name}
        className="block text-sm font-medium text-gray-700"
      >
        {label}
      </label>

      {/* Relative positioning allows us to place icons inside the field */}
      <div className="relative">

        {/* Display the left-side icon only if an icon is provided */}
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">

            {/* Render the icon received through props */}
            <Icon className="w-4 h-4 text-gray-400" />

          </div>
        )}

        {/* Dropdown field that allows the user to select an option */}
        <select

          // Connects the dropdown with its label
          id={name}

          // Identifies the field when handling form data
          name={name}

          // Pass additional properties such as value,
          // onChange, required and disabled to the select element
          {...props}

          // Apply styling using Tailwind CSS
          // Add extra left padding if an icon is present
          // appearance-none removes the browser's default dropdown arrow
          className={`w-full h-11 px-3 py-2 border border-gray-200
            rounded-xl bg-white text-gray-900 focus:outline-none
            focus:ring-2 focus:ring-violet-500 focus:border-transparent
            transition-all appearance-none ${Icon ? "pl-10" : ""}`}
        >

          {/* Loop through the options array to create dropdown options */}
          {options.map((option) => (

            // Supports both simple strings and objects containing
            // separate label and value properties
            <option
              key={option.value || option}
              value={option.value || option}
            >
              {option.label || option}
            </option>

          ))}

        </select>

        {/* Custom dropdown arrow displayed on the right side */}
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">

          {/* SVG used to draw the downward-facing arrow */}
          <svg
            className="w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>

        </div>
      </div>
    </div>
  );
};

// Export the component so it can be reused in other pages and components
export default SelectField;