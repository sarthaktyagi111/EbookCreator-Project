// The DashboardPage.jsx file is responsible for displaying and managing all the eBooks created by a logged-in user in your AI E-Book Creator project.

// It acts as the main dashboard from which a user can:
// - View all previously created eBooks.
// - Create a new eBook.
// - Delete an existing eBook.
// - Navigate to the book editor after creating an eBook.
// - See loading animations while data is being fetched from MongoDB.
// - Receive success or error notifications.



// React hooks for managing state and performing side effects
import { useEffect, useState } from "react";

// Used to navigate between different pages without reloading the website
import { useNavigate } from "react-router-dom";

// Used to display success and error notifications
import toast from "react-hot-toast";

// Icons used in the dashboard
import { Plus, Book } from "lucide-react";

// Reusable layout containing the common dashboard UI
import DashboardLayout from "../components/layout/DashboardLayout";

// Reusable custom button component
import Button from "../components/ui/Button";

// Custom hook used to access authentication-related information
import { useAuth } from "../context/AuthContext";

// Customized Axios instance for communicating with the backend
import axiosInstance from "../utils/axiosinstance";

// Contains all the backend API endpoint paths
import { API_PATHS } from "../utils/apipath";

// Component responsible for displaying an individual eBook
import BookCard from "../components/cards/BookCard";

// Modal used to create a new eBook
import CreateBookModal from "../components/modals/CreateBookModal";


// =====================================================
// SKELETON LOADER COMPONENT
// =====================================================

// This component displays a temporary placeholder for a book card
// while the actual eBook data is being fetched from the backend.
//
// It improves the user experience by avoiding a blank screen
// during the loading process.

const BookCardSkeleton = () => (
  <div className="animate-pulse bg-white border border-slate-200 rounded-lg shadow-sm">

    {/* Placeholder for the book cover */}
    <div className="w-full aspect-[16/25] bg-slate-200 rounded-t-lg"></div>

    <div className="p-4">

      {/* Placeholder for the book title */}
      <div className="h-6 bg-slate-200 rounded w-3/4 mb-2"></div>

      {/* Placeholder for additional book information */}
      <div className="h-4 bg-slate-200 rounded w-1/2"></div>

    </div>
  </div>
);


// =====================================================
// CONFIRMATION MODAL COMPONENT
// =====================================================

// This is a reusable modal that asks the user for confirmation
// before performing an important action, such as deleting a book.
//
// Props:
// isOpen    -> Determines whether the modal should be visible.
// onClose   -> Function called when the user closes the modal.
// onConfirm -> Function called when the user confirms the action.
// title     -> Heading displayed inside the modal.
// message   -> Confirmation message displayed to the user.

const ConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message
}) => {

  // If the modal is closed, do not render anything.
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">

      <div className="flex items-center justify-center min-h-screen px-4 text-center">

        {/* Dark overlay behind the modal.
            Clicking outside the modal closes it. */}
        <div
          className="fixed inset-0 bg-black/50 bg-opacity-25 transition-opacity"
          onClick={onClose}
        ></div>

        {/* Main modal container */}
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 relative">

          {/* Modal heading */}
          <h3 className="text-lg font-semibold text-slate-900 mb-4">
            {title}
          </h3>

          {/* Confirmation message */}
          <p className="text-slate-600 mb-5">
            {message}
          </p>

          {/* Modal action buttons */}
          <div className="flex justify-end space-x-3">

            {/* Closes the modal without performing the action */}
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>

            {/* Executes the function passed through onConfirm */}
            <Button
              onClick={onConfirm}
              className="bg-red-600 text-white hover:bg-red-700"
            >
              Confirm
            </Button>

          </div>
        </div>
      </div>
    </div>
  );
};


// =====================================================
// MAIN DASHBOARD PAGE COMPONENT
// =====================================================

const DashboardPage = () => {

  // Stores all the eBooks fetched from the backend.
  // Initially, the array is empty because no data has been fetched.
  const [books, setBooks] = useState([]);

  // Tracks whether the book data is currently being fetched.
  // Initially true because fetching begins when the page loads.
  const [isLoading, setIsLoading] = useState(true);

  // Controls whether the CreateBookModal is visible.
  // Initially false because the modal should remain closed.
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Stores the ID of the book that the user wants to delete.
  // null means that no book has been selected for deletion.
  const [bookToDelete, setBookToDelete] = useState(null);

  // Retrieves the currently logged-in user's information
  // from the authentication context.
  // Currently, user is not being used elsewhere in this component.
  const { user } = useAuth();

  // Allows us to navigate to another route programmatically.
  const navigate = useNavigate();


  // =====================================================
  // FETCH ALL EBOOKS FROM THE BACKEND
  // =====================================================

  // useEffect is used because fetching data from the backend
  // is a side effect that should happen after the component mounts.
  //
  // The empty dependency array [] means that this effect runs
  // on mounting rather than after every re-render.

  useEffect(() => {

    // Asynchronous function responsible for fetching books.
    const fetchBooks = async () => {

      try {

        // Send a GET request to the backend to obtain
        // all eBooks belonging to the logged-in user.
        //
        // axiosInstance automatically attaches the JWT token
        // if its authentication interceptor is configured.

        const response = await axiosInstance.get(
          API_PATHS.BOOKS.GET_BOOKS
        );

        // Store the received array of books in the state.
        // Updating the state causes React to re-render the dashboard.
        setBooks(response.data);

      } catch (error) {

        // Display an error notification if the API request fails.
        toast.error("Failed to fetch your eBooks.");

      } finally {

        // The finally block executes whether the request
        // succeeds or fails.
        //
        // Stop displaying skeleton loaders once fetching finishes.
        setIsLoading(false);

      }
    };

    // Call the function when the dashboard initially loads.
    fetchBooks();

  }, []);


  // =====================================================
  // DELETE AN EXISTING EBOOK
  // =====================================================

  const handleDeleteBook = async () => {

    // Safety check: if no book has been selected,
    // there is nothing to delete.
    if (!bookToDelete) return;

    try {

      // Send a DELETE request containing the selected book's ID.
      // The backend is responsible for deleting it from MongoDB.
      await axiosInstance.delete(
        `${API_PATHS.BOOKS.DELETE_BOOK}/${bookToDelete}`
      );

      // Remove the deleted book from the frontend state as well.
      //
      // filter() creates a new array containing every book
      // except the one whose ID matches bookToDelete.
      //
      // This allows the dashboard to update immediately
      // without refreshing the page or fetching all books again.

      setBooks(
        books.filter((book) => book._id !== bookToDelete)
      );

      // Inform the user that deletion was successful.
      toast.success("eBook deleted successfully.");

    } catch (error) {

      // Display the backend's error message if available.
      // Otherwise, display a default error message.
      toast.error(
        error.response?.data?.message || "Failed to delete eBook."
      );

    } finally {

      // Reset the selected book ID to null.
      // This also closes the confirmation modal.
      setBookToDelete(null);

    }
  };


  // =====================================================
  // OPEN CREATE BOOK MODAL
  // =====================================================

  const handleCreateBookClick = () => {

    // Setting this state to true makes the
    // CreateBookModal component visible.
    setIsCreateModalOpen(true);

  };


  // =====================================================
  // HANDLE SUCCESSFUL BOOK CREATION
  // =====================================================

  // This function is passed as a prop to CreateBookModal.
  //
  // Once a new book is successfully created by the modal,
  // the modal calls this function with the newly created book's ID.

  const handleBookCreated = (bookId) => {

    // Close the creation modal.
    setIsCreateModalOpen(false);

    // Redirect the user to the editor page for the newly created book.
    // Example: /editor/123abc
    navigate(`/editor/${bookId}`);

  };


  // =====================================================
  // DASHBOARD USER INTERFACE
  // =====================================================

  return (

    // Wrap the dashboard inside the common dashboard layout.
    // This allows shared UI elements such as navigation
    // to remain consistent across dashboard pages.

    <DashboardLayout>

      <div className="container mx-auto p-6 xl:px-20 md:px-10">

        {/* ============ DASHBOARD HEADER ============ */}

        <div className="flex items-center justify-between mb-8">

          <div>

            <h1 className="text-lg font-bold text-slate-900">
              All eBooks
            </h1>

            <p className="text-[13px] text-slate-600 mt-1">
              Create, edit, and manage all your AI-generated eBooks.
            </p>

          </div>

          {/* Clicking this button opens the CreateBookModal */}
          <Button
            className="whitespace-nowrap"
            onClick={handleCreateBookClick}
            icon={Plus}
          >
            Create New eBook
          </Button>

        </div>


        {/* ============ CONDITIONAL RENDERING ============ */}

        {/* The dashboard has three possible display states:
            1. Data is being fetched -> show skeleton loaders.
            2. Fetching finished but there are no books -> show empty state.
            3. Books are available -> display all book cards.
        */}

        {isLoading ? (

          // CASE 1: Books are currently being fetched.

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {/* Create an array of length 4 and render
                four skeleton cards as temporary placeholders. */}

            {Array.from({ length: 4 }).map((_, i) => (

              <BookCardSkeleton key={i} />

            ))}

          </div>

        ) : books.length === 0 ? (

          // CASE 2: Fetching is complete, but the books array is empty.

          <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-slate-200 rounded-xl mt-8">

            {/* Icon representing an empty book collection */}
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <Book className="w-8 h-8 text-slate-400" />
            </div>

            <h3 className="text-lg font-medium text-slate-900 mb-2">
              No eBooks Found
            </h3>

            <p className="text-slate-500 mb-6 max-w-md">
              You haven't created any eBooks yet.
              Get started by creating your first one.
            </p>

            {/* Encourage the user to create their first eBook */}
            <Button onClick={handleCreateBookClick} icon={Plus}>
              Create Your First eBook
            </Button>

          </div>

        ) : (

          // CASE 3: Books are available and ready to be displayed.

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {/* Iterate through all the books and create
                a separate BookCard component for each book. */}

            {books.map((book) => (

              <BookCard

                // Unique key helps React identify individual book cards.
                // MongoDB uses _id as the document's unique identifier.
                key={book._id}

                // Pass the complete book object to the BookCard component.
                book={book}

                // Pass a callback function to the BookCard.
                // When the delete button inside BookCard is clicked,
                // this function stores the selected book's ID.
                //
                // It does NOT immediately delete the book.
                // Instead, it opens the confirmation modal.
                onDelete={() => setBookToDelete(book._id)}

              />

            ))}

          </div>

        )}


        {/* ============ DELETE CONFIRMATION MODAL ============ */}

        <ConfirmationModal

          // Double exclamation marks convert a value into a boolean.
          // null becomes false, while a valid non-empty book ID becomes true.
          // Therefore, selecting a book for deletion opens this modal.
          isOpen={!!bookToDelete}

          // Closing the modal resets the selected book ID.
          onClose={() => setBookToDelete(null)}

          // Clicking Confirm executes the actual deletion function.
          onConfirm={handleDeleteBook}

          title="Delete eBook"

          message="Are you sure you want to delete this ebook? This action cannot be undone."

        />


        {/* ============ CREATE BOOK MODAL ============ */}

        <CreateBookModal

          // Controls the visibility of the creation modal.
          isOpen={isCreateModalOpen}

          // Closes the modal when the user cancels or exits.
          onClose={() => setIsCreateModalOpen(false)}

          // Called by CreateBookModal after successful book creation.
          // This closes the modal and navigates to the book editor.
          onBookCreated={handleBookCreated}

        />

      </div>
    </DashboardLayout>

  );
};


// Export the component so it can be imported into App.jsx
// and displayed through React Router.

export default DashboardPage;