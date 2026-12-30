// The BookCard.jsx file is a reusable child component responsible for displaying an individual eBook on the dashboard of your AI E-Book Creator project.

// Its main responsibilities are:
// - Displaying the book's cover image, title and author.
// - Navigating to the book viewing page.
// - Providing a button to edit the book.
// - Providing a button to request deletion of the book.
// - Providing hover effects and animations to improve the user experience.



// React Router hook used to navigate between different pages
// without reloading the website
import { useNavigate } from "react-router-dom";

// Base URL of the backend server
// Used to construct the complete book cover image URL
import { BASE_URL } from "../../utils/apiPaths";

// Icons used for editing and deleting an eBook
import { Edit, Trash2 } from "lucide-react";


// =====================================================
// BOOK CARD COMPONENT
// =====================================================

// This component is responsible for displaying an individual eBook.
//
// Props:
// book     -> Object containing all the information about the eBook,
//             such as _id, title, author and coverImage.
//
// onDelete -> Callback function received from the parent component.
//             It is called when the user clicks the delete button.

const BookCard = ({ book, onDelete }) => {

    // Initialize the navigate function using React Router.
    // This allows us to navigate to the book viewing page
    // or book editor page programmatically.

    const navigate = useNavigate();


    // =====================================================
    // CONSTRUCT BOOK COVER IMAGE URL
    // =====================================================

    // The book cover can be stored in two possible forms:
    //
    // 1. A complete external image URL:
    //    https://example.com/cover.jpg
    //
    // 2. A relative image path stored by our backend:
    //    /uploads/cover.jpg
    //
    // If the coverImage already starts with "http",
    // use the original URL directly.
    //
    // Otherwise, attach the backend server's BASE_URL
    // to construct a complete image URL.
    //
    // replace(/\\/g, "/") converts Windows-style backslashes
    // into forward slashes so the path works properly as a URL.

    const coverImageUrl = book.coverImage.startsWith("http")
        ? book.coverImage
        : `${BASE_URL}/backend${book.coverImage}`.replace(/\\/g, "/");


    // =====================================================
    // BOOK CARD USER INTERFACE
    // =====================================================

    return (

        // Main container of the entire book card.
        //
        // group:
        // Allows child elements to respond when the parent
        // book card is hovered over.
        //
        // relative:
        // Allows absolute-positioned child elements to be
        // positioned relative to this card.
        //
        // overflow-hidden:
        // Prevents images and other elements from overflowing
        // outside the rounded boundaries of the card.
        //
        // Hover effects:
        // Add a shadow, slightly change the border color
        // and move the card upwards when hovered over.

        <div
            className="group relative bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-gray-200 transition-all duration-200 hover:shadow-xl hover:shadow-gray-100/50 hover:-translate-y-1 cursor-pointer"

            // Clicking anywhere on the card navigates
            // to the viewing page of the corresponding book.
            //
            // The unique MongoDB book ID is included in the URL.
            // Example: /view-book/123abc

            onClick={() => navigate(`/view-book/${book._id}`)}
        >


            {/* ============ BOOK COVER SECTION ============ */}

            {/* This container holds the book cover image
                and the edit/delete action buttons.

                relative allows the buttons to be positioned
                at the top-right corner of the image.
            */}

            <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">


                {/* Display the cover image of the eBook */}

                <img

                    // Image URL constructed above
                    src={coverImageUrl}

                    // Alternative text displayed if the image
                    // cannot be loaded, also useful for accessibility
                    alt={book.title}

                    // aspect-[16/25] maintains a consistent book cover ratio.
                    //
                    // object-cover ensures the image fills its container
                    // while maintaining its original aspect ratio.
                    //
                    // group-hover:scale-105 slightly enlarges the image
                    // whenever the parent card is hovered over.

                    className="w-full aspect-[16/25] object-cover transition-transform duration-500 group-hover:scale-105"

                    // If the image fails to load,
                    // clear the image source.
                    //
                    // This is basic error handling, although using
                    // a fallback cover image would be more reliable.

                    onError={(e) => {
                        e.target.src = "";
                    }}

                />


                {/* ============ EDIT AND DELETE BUTTONS ============ */}

                {/* absolute top-3 right-3 positions the buttons
                    at the top-right corner of the book cover.

                    opacity-0 hides the buttons by default.

                    group-hover:opacity-100 makes them visible
                    when the user hovers over the entire book card.

                    transition-opacity provides a smooth appearance
                    and disappearance animation.
                */}

                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-2">


                    {/* ============ EDIT BUTTON ============ */}

                    <button

                        onClick={(e) => {

                            // Prevent the click event from bubbling
                            // up to the parent BookCard.
                            //
                            // Without this, clicking Edit would also
                            // trigger the parent card's onClick function,
                            // which navigates to the book viewing page.

                            e.stopPropagation();


                            // Navigate to the editor page for this book.
                            //
                            // Example: /editor/123abc

                            navigate(`/editor/${book._id}`);

                        }}

                        // Styling creates a circular button with
                        // a white background and shadow.

                        className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors cursor-pointer"
                    >

                        {/* Pencil icon representing the edit action */}
                        <Edit className="w-4 h-4 text-gray-700" />

                    </button>


                    {/* ============ DELETE BUTTON ============ */}

                    <button

                        onClick={(e) => {

                            // Prevent the parent book card's
                            // navigation function from executing
                            // when the Delete button is clicked.

                            e.stopPropagation();


                            // Execute the onDelete callback function
                            // received from the parent DashboardPage.
                            //
                            // Pass the unique ID of the selected book.
                            //
                            // This does not directly delete the book
                            // from MongoDB.
                            //
                            // Instead, DashboardPage handles the
                            // confirmation modal and the DELETE API request.

                            onDelete(book._id);

                        }}

                        className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-red-50 transition-colors group/delete cursor-pointer"
                    >

                        {/* Trash icon representing the delete action */}
                        <Trash2 className="w-4 h-4 text-red-500 group-hover/delete:text-red-600" />

                    </button>

                </div>

            </div>


            {/* ============ BOOK INFORMATION SECTION ============ */}

            {/* Display the book title and author at the bottom
                of the book cover.

                absolute bottom-0 left-0 right-0 positions this
                section at the bottom of the main card.
            */}

            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">


                {/* Dark gradient overlay behind the book information.

                    This improves the readability of white text
                    regardless of the book cover's background color.

                    absolute inset-0 makes the overlay occupy
                    the complete information section.
                */}

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent backdrop-blur-xs"></div>


                {/* relative ensures that the text is displayed
                    above the gradient overlay.
                */}

                <div className="relative">


                    {/* Display the title of the book.

                        line-clamp-2 limits the title to two lines
                        so long titles do not disrupt the card layout.
                    */}

                    <h3 className="font-semibold text-white text-sm leading-tight line-clamp-2 mb-11">

                        {book.title}

                    </h3>


                    {/* Display the author's name */}

                    <p className="text-[13px] text-gray/300 font-medium">

                        {book.author}

                    </p>

                </div>

            </div>


            {/* ============ DECORATIVE HOVER INDICATOR ============ */}

            {/* Adds a thin gradient-colored line at the bottom
                of the book card.

                The line is hidden by default and becomes visible
                when the user hovers over the card.

                This is purely for visual enhancement.
            */}

            <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        </div>

    );

};


// Export BookCard so that DashboardPage and other components
// can import and reuse it.

export default BookCard;