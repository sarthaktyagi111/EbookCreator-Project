
// The Features.jsx component is responsible for displaying the features and capabilities of your AI E-Book Creator application on the landing page.

// While Hero.jsx introduces your application and encourages users to start creating ebooks, Features.jsx explains what users can actually do with your application.

// Its main responsibilities are:
// - Displaying the important features of the application using cards.
// - Dynamically generating feature cards using the FEATURES array.
// - Providing a responsive layout for different screen sizes.
// - Making the landing page visually attractive using icons, gradients and hover animations.
// - Encouraging new users to register through the signup button.


// Import React to create the Features component.
import React from "react";

// Import the array containing all the features of our application.
// Each feature contains information such as icon, title,
// description and gradient colors.
import { FEATURES } from "../../utils/data";


// This component displays the features and capabilities
// of our E-Book Creator application on the landing page.
const Features = () => {
  return (

    // Main features section.
    // id="features" allows the navbar to navigate directly
    // to this section using href="#features".
    // relative provides a positioning reference for absolute children.
    // overflow-hidden prevents decorative elements from overflowing.
    <div
      id="features"
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >

      {/* Decorative gradient background.
          absolute inset-0 makes it cover the entire section.
          It is used only to improve the visual appearance. */}
      <div className="absolute inset-0 bg-gradient-to-b from-violet-50/50 via-transparent to-purple-50/50"></div>


      {/* Main container:
          Limits the maximum width of the content,
          centers it horizontally and provides responsive padding. */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">


        {/* =============== SECTION HEADING =============== */}

        {/* Contains the features badge, heading and description.
            text-center aligns all the text to the center.
            space-y-4 adds vertical spacing between elements. */}
        <div className="text-center space-y-4 mb-20">

          {/* Small badge indicating the Features section. */}
          <div className="inline-flex items-center space-x-2 bg-violet-100 px-4 py-2 rounded-full">

            {/* Animated purple dot.
                animate-pulse repeatedly changes its opacity. */}
            <span className="h-2 w-2 bg-purple-600 rounded-full animate-pulse"></span>

            <span className="text-sm text-violet-900 font-semibold">
              Features
            </span>

          </div>


          {/* Main heading of the features section.
              Responsive font sizes adjust according to screen size. */}
          <h2 className="text-4xl sm:text-5xl lg:text-5xl font-bold tracking-tight text-gray-900 mb-4">

            Everything You Need to{' '}

            {/* Displays the second part of the heading on a new line.
                bg-clip-text and text-transparent create gradient text. */}
            <span className="block mt-2 bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              Create Your Ebook
            </span>

          </h2>


          {/* Short description explaining the benefits
              of the features provided by our application. */}
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Our platform is packed with powerful features to help
            you write, design, and publish your ebook effortlessly.
          </p>

        </div>


        {/* =============== FEATURES GRID =============== */}

        {/* Responsive grid layout:
            Mobile screens  -> 1 column.
            Medium screens  -> 2 columns.
            Large screens   -> 4 columns.
            gap-6 provides spacing between feature cards. */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* Iterate through the FEATURES array using map().
              For every feature object, generate one feature card.

              This avoids manually writing separate JSX
              for every feature of the application. */}
          {FEATURES.map((feature, index) => {

            // Store the icon component of the current feature.
            // Different features can have different icons.
            // Capitalized variable names allow React to render
            // them as components using <Icon />.
            const Icon = feature.icon;

            return (

              // Individual feature card.
              // key helps React identify each item in the list.
              // group allows child elements to respond to
              // hovering over the entire parent card.
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-8 hover:border-violet-200 transition-all duration-300 border border-gray-100 hover:shadow-xl hover:shadow-violet-500/10 hover:translate-y-1"
              >

                {/* Decorative background overlay.
                    Initially transparent, but displays a light
                    gradient when the user hovers over the card. */}
                <div className="absolute inset-0 bg-gradient-to-br from-violet-50/0 to-purple-50/0 group-hover:from-violet-50/50 group-hover:to-purple-50/30 rounded-2xl transition-all duration-300"></div>


                {/* Actual content of the feature card.
                    relative keeps the content above the
                    decorative background overlay. */}
                <div className="relative space-y-4">


                  {/* =============== FEATURE ICON =============== */}

                  {/* Icon container with dynamic gradient colors.

                      feature.gradient provides different gradient
                      classes for different features.

                      Template literals allow us to combine
                      static Tailwind classes with dynamic values.

                      group-hover:scale-110 increases the icon
                      container size when the card is hovered. */}
                  <div
                    className={`w-14 h-14 flex-shrink-0 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >

                    {/* Render the icon associated with this feature. */}
                    <Icon className="w-7 h-7 text-white" />

                  </div>


                  {/* =============== FEATURE INFORMATION =============== */}

                  <div>

                    {/* Display the title of the current feature.
                        The text color changes on card hover. */}
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-violet-900 transition-colors">
                      {feature.title}
                    </h3>


                    {/* Display the description of the current feature.
                        Both title and description come from data.js. */}
                    <p className="text-gray-600 leading-relaxed text-sm">
                      {feature.description}
                    </p>


                    {/* =============== LEARN MORE TEXT =============== */}

                    {/* Initially invisible because of opacity-0.
                        Becomes visible when the parent card is hovered.

                        Currently, this is only a visual element.
                        No navigation or click functionality is attached. */}
                    <div className="pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">

                      <span className="text-sm text-violet-600 font-medium inline-flex items-center">

                        Learn more

                        {/* SVG arrow icon.
                            Moves slightly to the right on card hover. */}
                        <svg
                          className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >

                          {/* Defines the shape of the arrow. */}
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />

                        </svg>

                      </span>

                    </div>

                  </div>
                </div>
              </div>
            );
          })}

        </div>


        {/* =============== CALL TO ACTION SECTION =============== */}

        {/* Encourages users to register after learning
            about the features of our application. */}
        <div className="text-center mt-16">

          <p className="text-gray-600 mb-6">
            Ready to get started?
          </p>


          {/* Signup button.
              Navigates the user to the /signup page.
              Uses gradient colors, shadow and hover effects. */}
          <a
            href="/signup"
            className="inline-flex items-center px-8 py-4 space-x-2 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold shadow-lg rounded-xl shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-105 transition-all duration-200"
          >

            <span>Start Creating Today</span>

            {/* SVG right arrow displayed inside the signup button. */}
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >

              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />

            </svg>

          </a>

        </div>

      </div>
    </div>
  );
};


// Export the Features component so that it can be
// imported and displayed inside the landing page.
export default Features;