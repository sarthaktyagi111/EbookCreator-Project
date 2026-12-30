// The Testimonials.jsx component is responsible for displaying user reviews, ratings and feedback about your AI E-Book Creator application on the landing page.

// While Hero.jsx introduces your application and Features.jsx explains its capabilities, Testimonials.jsx is designed to build trust among potential users by showcasing the experiences of existing users.

// Its main responsibilities are:
// - Displaying user reviews dynamically from the TESTIMONIALS array.
// - Displaying star ratings according to each user's rating.
// - Displaying user profile pictures, names and professional titles.
// - Providing responsive testimonial cards with hover animations.
// - Displaying overall application statistics, such as average rating and total ebooks created.



// Import React to create the Testimonials component.
import React from "react";

// Import icons from the lucide-react library.
// Star is used to display ratings.
// Quote is used to represent user reviews.
import { Star, Quote } from "lucide-react";

// Import the array containing user testimonials.
// Each testimonial contains the author's name, rating,
// review, professional title and profile picture.
import { TESTIMONIALS } from "../../utils/data";


// This component displays user reviews, ratings and feedback
// about our E-Book Creator application on the landing page.
const Testimonials = () => {
  return (

    // Main testimonials section.
    // id="testimonials" allows the navbar to navigate
    // directly to this section using href="#testimonials".
    // relative provides a positioning reference for absolute children.
    // overflow-hidden prevents decorative elements from overflowing.
    <div
      id="testimonials"
      className="relative py-24 lg:py-32 bg-gradient-to-br from-violet-50 via-purple-50 to-white overflow-hidden"
    >

      {/* =============== DECORATIVE BACKGROUND =============== */}

      {/* Blurred circular shapes used to create
          a soft and attractive background.

          absolute positions them independently of the main content.
          rounded-full makes them circular.
          blur-3xl creates a strong blur effect.

          These elements have no functional role in the application. */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-violet-200/30 rounded-full blur-3xl"></div>

      <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl"></div>

      <div className="absolute bottom-20 right-10 w-64 h-64 bg-violet-200/30 rounded-full blur-3xl"></div>


      {/* Main container:
          Limits the maximum width of the content,
          centers it horizontally and provides responsive padding.
          relative keeps the content above the decorative background. */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">


        {/* =============== SECTION HEADER =============== */}

        {/* Contains the testimonials badge, heading and description.
            text-center centers the text.
            space-y-4 adds vertical spacing between children. */}
        <div className="text-center mb-20 space-y-4">

          {/* Small badge identifying the Testimonials section. */}
          <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-violet-100 shadow-sm">

            {/* Filled star icon representing user ratings. */}
            <Star className="w-4 h-4 text-violet-600 fill-violet-600" />

            <span className="text-sm font-semibold text-violet-900">
              Testimonials
            </span>

          </div>


          {/* Main heading with responsive font sizes. */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight">

            Loved by Creators

            {/* Displays the second part of the heading on a new line.
                bg-clip-text and text-transparent create gradient text. */}
            <span className="block mt-2 bg-gradient-to-r from-violet-600 to-purple-600 text-transparent bg-clip-text">
              Everywhere
            </span>

          </h2>


          {/* Description introducing the user feedback section. */}
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our site has received positive feedback from users
            and creators alike, with many praising the platform
            for its ease of use and the quality of the generated content.
          </p>

        </div>


        {/* =============== TESTIMONIALS GRID =============== */}

        {/* Responsive grid layout:
            Mobile screens  -> 1 column.
            Medium screens  -> 2 columns.
            Large screens   -> 3 columns.
            gap-6 adds spacing between testimonial cards. */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Iterate through the TESTIMONIALS array using map().
              For every testimonial object, generate one review card.

              This avoids manually writing separate JSX
              for every user's review. */}
          {TESTIMONIALS.map((testimonial, index) => (

            // Individual testimonial card.
            // key helps React identify each card in the list.
            // group allows child elements to respond to parent hover.
            // hover:-translate-y-2 moves the card slightly upward.
            <div
              key={index}
              className="group relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-gray-100 hover:border-violet-200 hover:shadow-2xl hover:shadow-violet-500/10 transition-all duration-300 hover:-translate-y-2"
            >


              {/* =============== QUOTE ICON =============== */}

              {/* Decorative quote icon positioned at the top-left
                  corner of the testimonial card.

                  Negative top and left values position it
                  slightly outside the card.

                  group-hover:rotate-12 rotates the icon
                  when the user hovers over the entire card. */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-500/30 rotate-6 group-hover:rotate-12 transition-transform duration-300">

                <Quote className="w-6 h-6 text-white" />

              </div>


              {/* =============== RATING STARS =============== */}

              {/* Dynamically display stars according to the user's rating.

                  Array(testimonial.rating) creates an array
                  having a length equal to the rating.

                  The spread operator converts its empty slots
                  into iterable undefined values.

                  map() renders one Star component for each value.

                  Example:
                  rating = 5 -> Display 5 stars.
                  rating = 4 -> Display 4 stars. */}
              <div className="flex items-center space-x-1 mb-6">

                {[...Array(testimonial.rating)].map((_, i) => (

                  <Star
                    key={i}
                    className="w-5 h-5 text-violet-500 fill-violet-500"
                  />

                ))}

              </div>


              {/* =============== USER REVIEW =============== */}

              {/* Display the actual review written by the user.
                  The review is obtained from the current
                  testimonial object in the TESTIMONIALS array. */}
              <p className="text-gray-700 mb-8 leading-relaxed text-base">

                "{testimonial.quote}"

              </p>


              {/* =============== AUTHOR INFORMATION =============== */}

              {/* Displays the author's profile picture,
                  name and professional title horizontally. */}
              <div className="flex items-center space-x-4">


                {/* Profile picture container. */}
                <div className="relative">

                  {/* Decorative gradient glow behind the avatar. */}
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-500 to-purple-600 rounded-full blur opacity-30"></div>


                  {/* Display the user's profile picture.

                      src receives the image URL from testimonial.avatar.
                      alt provides alternative text using the author's name.
                      rounded-full makes the image circular.
                      object-cover maintains the image proportions
                      while filling the available space.
                      ring-2 adds an outline around the image. */}
                  <img
                    className="relative w-14 h-14 rounded-full object-cover ring-2 ring-white shadow-lg"
                    src={testimonial.avatar}
                    alt={testimonial.author}
                  />

                </div>


                {/* Author's name and professional title.
                    flex-1 allows this section to occupy
                    the remaining available horizontal space. */}
                <div className="flex-1">

                  {/* Display the name of the person giving the review. */}
                  <p className="font-semibold text-gray-900 text-base">
                    {testimonial.author}
                  </p>


                  {/* Display the person's profession or designation.
                      Example: Author, Content Creator or Educator. */}
                  <p className="text-gray-500 text-sm">
                    {testimonial.title}
                  </p>

                </div>

              </div>


              {/* =============== HOVER BACKGROUND =============== */}

              {/* Decorative gradient overlay.

                  Initially, the gradient colors are transparent.
                  When the card is hovered, a light gradient appears.

                  -z-10 places the overlay at a lower stacking level
                  so that it does not cover the card's text. */}
              <div className="absolute inset-0 bg-gradient-to-br from-violet-50/0 to-purple-50/0 group-hover:from-violet-50/50 group-hover:to-purple-50/30 rounded-3xl transition-all duration-300 -z-10"></div>

            </div>

          ))}

        </div>


        {/* =============== APPLICATION STATISTICS =============== */}

        {/* Displays overall application statistics.

            Mobile screens -> 1 column.
            Small screens and above -> 3 columns.

            These values are currently hardcoded.
            They are not calculated from user reviews
            or fetched from the backend/database. */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">


          {/* Total number of creators using the application. */}
          <div className="text-center">

            <div className="text-4xl font-bold text-gray-900 mb-2">
              50K+
            </div>

            <div className="text-gray-600">
              Happy Creators
            </div>

          </div>


          {/* Overall average rating of the application. */}
          <div className="text-center">

            <div className="text-4xl font-bold text-gray-900 mb-2">
              4.9/5
            </div>

            <div className="text-gray-600">
              Average Rating
            </div>

          </div>


          {/* Total number of ebooks created using the application. */}
          <div className="text-center">

            <div className="text-4xl font-bold text-gray-900 mb-2">
              100K+
            </div>

            <div className="text-gray-600">
              Ebooks Created
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};


// Export the Testimonials component so that it can
// be imported and displayed inside the landing page.
export default Testimonials;