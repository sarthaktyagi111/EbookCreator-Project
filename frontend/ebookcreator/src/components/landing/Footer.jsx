// Purpose of this Footer.jsx file

// The Footer.jsx component is responsible for displaying the bottom section of the landing page of your AI E-Book Creator application.

// A footer generally contains information about the application, important navigation links, social media links, legal information and copyright details.

// Unlike Hero.jsx, which introduces the application, or Features.jsx, which explains its capabilities, Footer.jsx helps users navigate to other important sections of the website and find additional information.

// Its main responsibilities are:
// - Displaying the application logo, brand name and description.
// - Providing social media links to Twitter, LinkedIn and GitHub.
// - Providing quick navigation links to different sections of the website.
// - Displaying legal links such as Privacy Policy and Terms and Conditions.
// - Automatically displaying the current copyright year.
// - Providing a responsive layout for mobile, tablet and desktop screens.



// Import icons from the lucide-react library.
// BookOpen is used as the application logo.
// Twitter, Linkedin and Github are used for social media links.
import { BookOpen, Send, BriefcaseBusiness, CodeXml } from 'lucide-react';


// Footer component represents the bottom section
// of the landing page of our E-Book Creator application.
//
// It contains branding information, social media links,
// quick navigation links and copyright information.
const Footer = () => {
    return (

        // Semantic HTML footer element.
        // Represents the bottom section of the webpage.
        // relative provides a positioning reference for absolute children.
        // bg-gradient-to-br creates a diagonal gradient background.
        // overflow-hidden prevents decorative elements from overflowing.
        <footer className="relative bg-gradient-to-br from-gray-950 via-gray-950 to-violet-950 text-white overflow-hidden">


            {/* =============== DECORATIVE BACKGROUND =============== */}

            {/* Decorative background container.
                absolute inset-0 makes it cover the entire footer.
                opacity-5 makes the background effect very subtle. */}
            <div className="absolute inset-0 opacity-5">

                {/* Intended to create a blurred violet glow
                    in the top-right corner of the footer.

                    Width and height are currently missing,
                    so this decorative element may not be visible. */}
                <div className="absolute top-0 right-0 bg-violet-500 rounded-full blur-3xl"></div>

            </div>


            {/* Main footer container.
                max-w-7xl limits the maximum width.
                mx-auto centers the container horizontally.
                px-6 and lg:px-8 provide responsive horizontal padding.
                relative keeps the content above the background. */}
            <div className="relative max-w-7xl mx-auto px-6 lg:px-8">


                {/* =============== MAIN FOOTER CONTENT =============== */}

                {/* Responsive grid layout:
                    Mobile screens -> Single column.
                    Medium screens and above -> 12-column grid.

                    The brand section occupies 5 columns.
                    The quick links section occupies 7 columns.

                    py-16 provides vertical padding.
                    gap-12 adds spacing between the sections. */}
                <div className="py-16 grid grid-cols-1 md:grid-cols-12 gap-12">


                    {/* =============== BRAND SECTION =============== */}

                    {/* Contains the application logo, name,
                        description and social media links.

                        md:col-span-5 makes this section occupy
                        5 out of 12 columns on medium and larger screens. */}
                    <div className="md:col-span-5 space-y-6">


                        {/* Application logo and brand name.
                            Clicking this link navigates to the homepage.

                            group allows child elements to respond
                            when the entire link is hovered over. */}
                        <a
                            href="/"
                            className="flex items-center space-x-2.5 group"
                        >

                            {/* Logo container with gradient background,
                                rounded corners and shadow.

                                group-hover:scale-105 increases the logo
                                size when the parent link is hovered. */}
                            <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/30 group-hover:shadow-violet-500/50 transition-all duration-300 group-hover:scale-105">

                                {/* Book icon represents the ebook application. */}
                                <BookOpen className="w-5 h-5 text-white" />

                            </div>


                            {/* Application brand name. */}
                            <span className="text-xl font-semibold tracking-tight">
                                eBook Creator
                            </span>

                        </a>


                        {/* Short description explaining the purpose
                            of our AI-powered E-Book Creator application.

                            max-w-sm limits the width of the paragraph.
                            leading-relaxed improves text readability. */}
                        <p className="text-gray-400 leading-relaxed max-w-sm">
                            Create, design, and publish stunning ebooks
                            with the power of AI.
                        </p>


                        {/* =============== SOCIAL MEDIA LINKS =============== */}

                        {/* Displays all social media icons horizontally.
                            space-x-3 adds spacing between the icons. */}
                        <div className="flex space-x-3 pt-2 items-center">


                            {/* Twitter link.
                                Currently points to the Twitter homepage.

                                aria-label provides an accessible name
                                because this link contains only an icon.

                                hover:bg-violet-600 changes the background.
                                hover:scale-110 increases the icon container size. */}
                            <a
                                href="https://twitter.com"
                                className="w-10 h-10 bg-white/5 hover:bg-violet-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                                aria-label="Twitter"
                            >
                                <Send className="w-5 h-5" />
                            </a>


                            {/* LinkedIn link.
                                Can later be replaced with the project's
                                official LinkedIn profile URL. */}
                            <a
                                href="https://linkedin.com"
                                className="w-10 h-10 bg-white/5 hover:bg-violet-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                                aria-label="LinkedIn"
                            >
                                <BriefcaseBusiness className="w-5 h-5" />
                            </a>


                            {/* GitHub link.
                                Can later be replaced with the actual
                                GitHub repository URL of our project. */}
                            <a
                                href="https://github.com"
                                className="w-10 h-10 bg-white/5 hover:bg-violet-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                                aria-label="GitHub"
                            >
                                <CodeXml className="w-5 h-5" />
                            </a>

                        </div>

                    </div>


                    {/* =============== QUICK LINKS SECTION =============== */}

                    {/* Occupies 7 out of 12 columns on medium screens.

                        This section contains another grid:
                        Mobile screens -> 2 columns.
                        Small screens and above -> 3 columns.

                        Contains Product, Company and Legal links. */}
                    <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">


                        {/* =============== PRODUCT LINKS =============== */}

                        <div>

                            {/* Heading for product-related navigation links. */}
                            <h3 className="text-sm font-semibold text-white mb-4">
                                Product
                            </h3>


                            {/* ul represents an unordered list.
                                Each li represents an individual navigation link.
                                space-y-3 adds vertical spacing between links. */}
                            <ul className="space-y-3">

                                {/* Navigates to the Features section
                                    having id="features" on the current page. */}
                                <li>
                                    <a
                                        href="#features"
                                        className="text-gray-400 hover:text-violet-400 transition-colors duration-200 text-sm"
                                    >
                                        Features
                                    </a>
                                </li>


                                {/* Navigates to the Pricing section,
                                    if an element with id="pricing" exists. */}
                                <li>
                                    <a
                                        href="#pricing"
                                        className="text-gray-400 hover:text-violet-400 transition-colors duration-200 text-sm"
                                    >
                                        Pricing
                                    </a>
                                </li>


                                {/* Navigates to the Templates section,
                                    if an element with id="templates" exists. */}
                                <li>
                                    <a
                                        href="#templates"
                                        className="text-gray-400 hover:text-violet-400 transition-colors duration-200 text-sm"
                                    >
                                        Templates
                                    </a>
                                </li>

                            </ul>

                        </div>


                        {/* =============== COMPANY LINKS =============== */}

                        {/* Contains links providing additional
                            information about the application or company. */}
                        <div>

                            <h3 className="text-sm font-semibold text-white mb-4">
                                Company
                            </h3>

                            <ul className="space-y-3">

                                {/* Link to the About section. */}
                                <li>
                                    <a
                                        href="#about"
                                        className="text-gray-400 hover:text-violet-400 transition-colors duration-200 text-sm"
                                    >
                                        About
                                    </a>
                                </li>


                                {/* Link to the Contact section. */}
                                <li>
                                    <a
                                        href="#contact"
                                        className="text-gray-400 hover:text-violet-400 transition-colors duration-200 text-sm"
                                    >
                                        Contact
                                    </a>
                                </li>


                                {/* Link to the Blog section. */}
                                <li>
                                    <a
                                        href="#blog"
                                        className="text-gray-400 hover:text-violet-400 transition-colors duration-200 text-sm"
                                    >
                                        Blog
                                    </a>
                                </li>

                            </ul>

                        </div>


                        {/* =============== LEGAL LINKS =============== */}

                        {/* Contains links related to the application's
                            privacy policy and terms of service. */}
                        <div>

                            <h3 className="text-sm font-semibold text-white mb-4">
                                Legal
                            </h3>

                            <ul className="space-y-3">

                                {/* Privacy Policy link.
                                    Intended to provide information about
                                    how user data is collected and handled. */}
                                <li>
                                    <a
                                        href="#privacy"
                                        className="text-gray-400 hover:text-violet-400 transition-colors duration-200 text-sm"
                                    >
                                        Privacy
                                    </a>
                                </li>


                                {/* Terms and Conditions link.
                                    Intended to provide information about
                                    the rules for using the application. */}
                                <li>
                                    <a
                                        href="#terms"
                                        className="text-gray-400 hover:text-violet-400 transition-colors duration-200 text-sm"
                                    >
                                        Terms
                                    </a>
                                </li>

                            </ul>

                        </div>

                    </div>

                </div>


                {/* =============== BOTTOM BAR =============== */}

                {/* Displays copyright information and a closing message.

                    border-t creates a horizontal line above this section.
                    border-white/10 makes the line subtle.
                    py-8 adds vertical padding. */}
                <div className="border-t border-white/10 py-8">


                    {/* Responsive flexbox layout:
                        Mobile screens -> Vertical arrangement.
                        Medium screens and above -> Horizontal arrangement.

                        justify-between places the two paragraphs
                        at opposite ends on larger screens. */}
                    <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">


                        {/* Copyright information.

                            new Date() creates a Date object representing
                            the current date and time.

                            getFullYear() extracts the current year.

                            This automatically displays the current year
                            whenever the component is rendered, without
                            manually updating the copyright text each year. */}
                        <p className="text-gray-400 text-sm">

                            © {new Date().getFullYear()} eBook Creator. All rights reserved.

                        </p>


                        {/* Closing message for the application.
                            The heart symbol is highlighted in violet. */}
                        <p className="text-gray-500 text-sm">

                            Made with <span className="text-violet-400">❤</span> for creators

                        </p>

                    </div>

                </div>

            </div>

        </footer>
    );
};


// Export the Footer component so that it can be
// imported and displayed inside the landing page
// or reused on other pages of the application.
export default Footer;