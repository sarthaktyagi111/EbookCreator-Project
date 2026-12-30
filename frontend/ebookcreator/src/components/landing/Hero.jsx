// The Hero.jsx file is responsible for displaying the hero section of the landing page of your AI E-Book Creator project.

// A hero section is the large, prominent section of a website that users generally see immediately after opening the website, below the navbar.

// Its main purpose is to introduce your application, explain what it does and encourage users to start using it.


// Import icons from the lucide-react library.
// These icons are used to improve the visual appearance of the hero section.
import { ArrowRight, Sparkles, BookOpen, Zap } from "lucide-react";

// Import the custom authentication hook.
// It allows us to access authentication information from AuthContext.
import { useAuth } from "../../context/AuthContext";

// Link is used for navigation between different pages
// without reloading the entire website.
import { Link } from "react-router-dom";

// Import the dashboard preview image from the assets folder.
import HERO_IMG from "../../assets/hero.png";


// Hero component represents the main introductory section
// of the landing page of our E-Book Creator application.
const Hero = () => {

  // Get the authentication status of the current user.
  // true  -> User is logged in.
  // false -> User is not logged in.
  const { isAuthenticated } = useAuth();

  return (
    // Main hero section with a light gradient background.
    // relative allows child elements to use absolute positioning.
    // overflow-hidden prevents decorative elements from overflowing.
    <div className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-white to-purple-50">

      {/* Main container:
          Limits the maximum width and keeps the content centered.
          Provides responsive horizontal and vertical spacing. */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-20 relative">

        {/* Responsive grid layout:
            Mobile screens  -> Single column.
            Large screens   -> Two columns (content and image).
            items-center vertically aligns both sections. */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ================= LEFT CONTENT SECTION ================= */}

          <div className="max-w-xl space-y-8">

            {/* Small badge highlighting that the application uses AI. */}
            <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-violet-100 shadow-sm">

              {/* Sparkles icon represents AI-powered functionality. */}
              <Sparkles className="w-4 h-4 text-violet-600" />

              <span className="text-violet-900 font-medium text-sm">
                AI-Powered Publishing
              </span>
            </div>


            {/* Main heading of the landing page.
                Responsive text sizes adjust according to screen size. */}
            <h1 className="text-5xl sm:text-6xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight">

              Create Stunning

              {/* Display the second part of the heading on a new line.
                  bg-clip-text and text-transparent create gradient text. */}
              <span className="block mt-2 bg-gradient-to-r from-violet-600 via-purple-600 to-purple-600 text-transparent bg-clip-text">
                Ebooks in Minutes
              </span>

            </h1>


            {/* Short description explaining the purpose
                and benefits of our E-Book Creator application. */}
            <p className="text-lg text-gray-600 leading-relaxed">
              From idea to published ebook, this AI-powered platform
              helps you write and design your thoughts and ideas into
              professional ebooks.
            </p>


            {/* ================= ACTION BUTTONS ================= */}

            {/* Buttons are displayed vertically on mobile screens
                and horizontally on larger screens. */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">

              {/* Primary call-to-action button.

                  Conditional navigation:
                  If the user is authenticated, go to /dashboard.
                  Otherwise, redirect the user to /login.

                  Link provides navigation without a full page reload. */}
              <Link
                to={isAuthenticated ? "/dashboard" : "/login"}
                className="group inline-flex items-center space-x-2 bg-gradient-to-r from-violet-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-105 transition-all duration-200"
              >

                <span>Start Creating for Free</span>

                {/* Arrow moves slightly to the right when
                    the user hovers over the parent button. */}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />

              </Link>


              {/* Secondary action button.
                  Navigates to the element having id="demo"
                  on the same page, if that element exists. */}
              <a
                href="#demo"
                className="inline-flex items-center space-x-2 text-gray-700 font-medium hover:text-violet-900 transition-colors duration-200"
              >
                <span>Watch Demo</span>
                <span className="text-violet-600">-</span>
              </a>

            </div>


            {/* ================= STATISTICS SECTION ================= */}

            {/* Displays promotional statistics about the application.
                Currently, these values are hardcoded and are not
                fetched from the backend or database. */}
            <div className="flex items-center gap-8 pt-4">

              {/* Total number of books created. */}
              <div>
                <div className="text-2xl font-bold text-gray-900">
                  50k+
                </div>

                <div className="text-sm text-gray-600">
                  Books Created
                </div>
              </div>

              {/* Vertical separator between statistics. */}
              <div className="w-px h-12 bg-gray-200"></div>


              {/* Application user rating. */}
              <div>
                <div className="text-2xl font-bold text-gray-900">
                  4.9/5
                </div>

                <div className="text-sm text-gray-600">
                  User Rating
                </div>
              </div>

              {/* Vertical separator. */}
              <div className="w-px h-12 bg-gray-200"></div>


              {/* Average time required to create an ebook. */}
              <div>
                <div className="text-2xl font-bold text-gray-900">
                  10min
                </div>

                <div className="text-sm text-gray-600">
                  Avg. Creation
                </div>
              </div>

            </div>

          </div>


          {/* ================= RIGHT CONTENT SECTION ================= */}

          {/* Contains the dashboard preview image,
              floating information cards and decorative elements. */}
          <div className="relative pl-6 lg:pl-8">

            <div className="relative">

              {/* Decorative gradient glow behind the dashboard image.
                  blur-2xl creates a soft glowing effect.
                  -inset-4 extends the glow outside the image container. */}
              <div className="absolute -inset-4 bg-gradient-to-r from-violet-600 to-purple-600 rounded-3xl opacity-20 blur-2xl"></div>


              {/* Main dashboard image container.
                  Adds rounded corners, border and shadow. */}
              <div className="relative bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100">

                {/* Display the imported dashboard preview image.
                    w-full makes it occupy the available width.
                    h-auto maintains the original aspect ratio.
                    alt provides alternative text for accessibility. */}
                <img
                  src={HERO_IMG}
                  alt="AI EBook Creator Dashboard"
                  className="w-full h-auto"
                />


                {/* ================= AI GENERATION CARD ================= */}

                {/* Floating card positioned at the top-right of the image.
                    Uses animation classes to create an entrance effect.

                    This is a visual representation of AI processing,
                    not the actual AI generation status. */}
                <div className="absolute top-6 right-6 bg-white rounded-2xl shadow-xl p-4 backdrop-blur-sm border border-gray-100 animate-in fade-in slide-in-from-right duration-700">

                  <div className="flex items-center space-x-3">

                    {/* Icon container with a purple gradient background. */}
                    <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-violet-500 to-purple-600 rounded-lg">

                      {/* Lightning icon represents fast AI processing. */}
                      <Zap className="w-5 h-5 text-white" />

                    </div>

                    {/* Text displayed inside the AI generation card. */}
                    <div>
                      <div className="text-xs text-gray-900">
                        Processing
                      </div>

                      <div className="text-sm text-gray-900 font-semibold">
                        AI Generation
                      </div>
                    </div>

                  </div>
                </div>


                {/* ================= COMPLETION CARD ================= */}

                {/* Floating card positioned at the bottom-left.
                    Represents an example of successful ebook generation.
                    The number of pages is currently hardcoded. */}
                <div className="absolute bottom-6 left-6 bg-white rounded-2xl shadow-xl p-4 backdrop-blur-sm border border-gray-100 animate-in fade-in slide-in-from-left duration-700 delay-300">

                  <div className="flex items-center space-x-3">

                    {/* Green icon container represents completion. */}
                    <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg">

                      {/* Book icon represents the generated ebook. */}
                      <BookOpen className="w-5 h-5 text-white" />

                    </div>

                    {/* Example ebook completion information. */}
                    <div>
                      <div className="text-xs text-gray-500">
                        Completed
                      </div>

                      <div className="text-sm text-gray-900 font-semibold">
                        247 Pages
                      </div>
                    </div>

                  </div>
                </div>

              </div>
            </div>


            {/* ================= DECORATIVE ANIMATIONS ================= */}

            {/* Decorative rotating square.
                Completes one rotation every 20 seconds.
                Rotates faster when the user hovers over it.
                It has no functional role in the application. */}
            <div className="absolute -top-8 -left-8 w-20 h-20 bg-violet-400/20 rounded-2xl rotate-12 animate-[spin_20s_linear_infinite] hover:animate-[spin_5s_linear_infinite] transition-all duration-300 z-20"></div>


            {/* Decorative rotating circle.
                Rotates in the opposite direction.
                Used only to improve the visual appearance. */}
            <div className="absolute -bottom-8 -right-6 w-32 h-32 bg-purple-400/20 rounded-full -rotate-12 animate-[spin_25s_linear_infinite_reverse] hover:animate-[spin_8s_linear_infinite_reverse] transition-all duration-300 z-20"></div>

          </div>

        </div>
      </div>
    </div>
  );
};

// Export the Hero component so that it can be imported
// and displayed inside the landing page.
export default Hero;