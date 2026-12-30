// The Button.jsx file inside your ui folder is a reusable UI component that allows you to create different types of buttons throughout your E-book Creator project using a single component.

// Instead of repeatedly writing button styling, loading animations and icon logic on every page, you can define everything inside Button.jsx and customize it using props.
// 1. Purpose of Button.jsx in your project
// You can use this component for:
// - Login and Register buttons.
// - Create Book button.
// - Save Changes button.
// - Generate AI Content button.
// - Delete Book button.
// - Download PDF button.



// Import React for creating the reusable Button component
import React from 'react';

// Reusable Button component that supports different styles,
// sizes, icons, loading states and additional HTML button attributes
const Button = ({
  variant = "primary",
  size = "md",
  isLoading = false,
  children,
  icon: Icon,
  className,
  ...props
}) => {

  // Store different button styles inside an object.
  // Each key represents a different visual variant of the button.
  const variants = {

    // Main action buttons such as Login, Register and Create Book
    primary: "bg-gradient-to-r from-violet-400 to-violet-500 hover:bg-violet-700 text-white shadow-sm hover:shadow-md",

    // Secondary actions such as Cancel and Go Back
    secondary: "bg-gray-100 hover:bg-gray-200 text-gray-700",

    // Transparent buttons used for less important actions
    ghost: "bg-transparent hover:bg-gray-100 text-gray-700",

    // Buttons used for destructive actions such as Delete Book
    danger: "bg-transparent hover:bg-red-50 text-red-600"
  };

  // Store different button sizes inside an object.
  // Each size controls padding, height, font size and border radius.
  const sizes = {
    sm: "px-3 py-1.5 text-sm h-8 rounded-lg",
    md: "px-4 py-2.5 text-sm h-11 rounded-xl",
    lg: "px-6 py-3 text-base h-12 rounded-xl"
  };

  return (

    <button

      // Apply common styles to every button.

      // variants[variant] retrieves the styling based on
      // the variant prop, such as primary, secondary or danger.

      // sizes[size] retrieves the styling based on
      // the size prop, such as sm, md or lg.

      // className allows the parent component to provide
      // additional custom Tailwind CSS classes.

      className={`
        inline-flex items-center justify-center
        font-medium transition-all duration-200
        focus:outline-none focus:ring-2
        focus:ring-violet-500 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        whitespace-nowrap
        ${variants[variant]}
        ${sizes[size]}
        ${className ? className : ""}
      `}

      // Disable the button while an operation is in progress
      // to help prevent repeated clicks or duplicate API requests
      disabled={isLoading}

      // Forward additional props such as onClick, type,
      // id, name and aria-label to the actual HTML button
      {...props}
    >

      {/* Conditional rendering:
          If isLoading is true, display a loading spinner.
          Otherwise, display the button icon and content. */}

      {isLoading ? (

        // SVG loading spinner displayed while an operation
        // such as login or AI generation is in progress
        <svg
          className="w-5 h-5 animate-spin"
          fill="none"
          viewBox="0 0 24 24"
        >

          {/* Low-opacity circular background of the spinner */}
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>

          {/* Visible portion of the spinner that rotates */}
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>

        </svg>

      ) : (

        // React Fragment groups the icon and button content
        // without creating an additional HTML element
        <>

          {/* Render the icon only if an icon prop is provided */}
          {Icon && <Icon className="w-4 h-4 mr-2" />}

          {/* Display the text or content passed between
              the opening and closing Button tags */}
          {children}

        </>
      )}

    </button>
  );
};

// Export the Button component so it can be reused
// throughout the application
export default Button;