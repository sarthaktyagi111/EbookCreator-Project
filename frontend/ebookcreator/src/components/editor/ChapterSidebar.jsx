// In your E-Book Creator project, ChapterSidebar.jsx is responsible for displaying and managing the list of chapters on the left side of the book editor page.

// It allows users to:
// - View all the chapters of an eBook.
// - Select a chapter to read or edit its content.
// - Generate chapter content using Gemini AI.
// - Delete an existing chapter.
// - Add a new chapter.
// - Rearrange chapters using drag-and-drop functionality.
// - Navigate back to the dashboard.

import React from "react";

// Used to navigate between different pages
import { useNavigate } from "react-router-dom";

// Icons used in the chapter sidebar
import {
  ArrowLeft,
  Sparkles,
  Trash2,
  Plus,
  GripVertical
} from "lucide-react";

// Core components for implementing drag-and-drop functionality
import { DndContext, closestCenter } from "@dnd-kit/core";

// Components and hooks used to create a sortable list
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable
} from "@dnd-kit/sortable";

// Converts drag movement into CSS transform properties
import { CSS } from "@dnd-kit/utilities";

// Reusable button component
import Button from "../ui/Button";


// ======================================================
// SORTABLE ITEM COMPONENT
// Represents an individual draggable chapter in the sidebar
// ======================================================

const SortableItem = ({
  chapter,
  index,
  selectedChapterIndex,
  onSelectChapter,
  onDeleteChapter,
  onGenerateChapterContent,
  isGenerating
}) => {

  // useSortable makes an individual chapter draggable
  // Each chapter must have a unique identifier
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition
  } = useSortable({
    id: chapter._id || `new-${index}`
  });

  // Apply CSS transformations and animations while dragging
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (

    // Main container for an individual chapter
    // setNodeRef connects this HTML element to the drag-and-drop system
    <div
      ref={setNodeRef}
      style={style}
      className="group flex items-center bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 relative overflow-hidden"
    >

      {/* Button used to select a particular chapter */}
      <button

        // Highlight the chapter if it is currently selected
        className={`flex-1 flex items-center p-3 text-sm rounded-l-lg text-left transition-colors
          ${
            selectedChapterIndex === index
              ? "bg-violet-50/50 text-violet-800 font-semibold"
              : "text-slate-600 hover:bg-slate-100"
          }
        `}

        // Inform the parent component which chapter was selected
        onClick={() => onSelectChapter(index)}
      >

        {/* Drag handle used to rearrange chapters */}
        {/* listeners provide drag-related event handlers */}
        {/* attributes provide drag-related accessibility attributes */}
        <GripVertical
          className="w-4 h-4 text-slate-400 mr-2 cursor-grab"
          {...listeners}
          {...attributes}
        />

        {/* Display chapter title */}
        {/* truncate adds ... when the title is too long */}
        <span className="truncate">
          {chapter.title}
        </span>

      </button>


      {/* Chapter action buttons */}
      {/* These buttons become visible when hovering over a chapter */}
      <div className="flex items-center ml-2 bg-white opacity-0 group-hover:opacity-100 transition-opacity px-2 py-3 absolute right-0">

        {/* Button to generate chapter content using AI */}
        <Button
          variant="ghost"
          size="small"
          className="py-2 px-2"

          // Request AI-generated content for this chapter
          onClick={() => onGenerateChapterContent(index)}

          // Show loading state only for the chapter being generated
          isLoading={isGenerating === index}

          title="Generate Content with AI"
        >

          {/* Display sparkle icon when content is not being generated */}
          {isGenerating !== index && (
            <Sparkles className="w-3.5 h-3.5 text-violet-800" />
          )}

        </Button>


        {/* Button used to delete the current chapter */}
        <Button
          variant="ghost"
          size="small"
          className="py-2 px-2"
          onClick={() => onDeleteChapter(index)}
          title="Delete chapter"
        >
          <Trash2 className="w-3.5 h-3.5 text-red-500" />
        </Button>

      </div>

    </div>
  );
};


// ======================================================
// CHAPTER SIDEBAR COMPONENT
// Displays and manages the complete list of book chapters
// ======================================================

const ChapterSidebar = ({
  book,
  selectedChapterIndex,
  onSelectChapter,
  onAddChapter,
  onDeleteChapter,
  onGenerateChapterContent,
  isGenerating,
  onReorderChapters,
}) => {

  // React Router hook used for page navigation
  const navigate = useNavigate();


  // Create an array containing the IDs of all chapters
  // Existing chapters use their MongoDB IDs when available
  // New chapters without IDs use temporary identifiers
  const chapterIds = book.chapters.map(
    (chapter, index) => chapter._id || `new-${index}`
  );


  // Function executed when the user finishes dragging a chapter
  const handleDragEnd = (event) => {

    // active: Chapter being dragged
    // over: Chapter over which the dragged item is dropped
    const { active, over } = event;

    // Check whether the chapter has moved to a different position
    if (active.id !== over.id) {

      // Find the original position of the dragged chapter
      const oldIndex = chapterIds.indexOf(active.id);

      // Find the destination position of the chapter
      const newIndex = chapterIds.indexOf(over.id);

      // Ask the parent component to update the chapter order
      onReorderChapters(oldIndex, newIndex);
    }
  };


  return (

    // Main sidebar container
    // Fixed width with a vertical flexbox layout
    <aside className="w-80 h-full bg-white border-r border-slate-200 flex flex-col">

      {/* ================= SIDEBAR HEADER ================= */}
      <div className="p-4 border-b border-slate-200">

        {/* Navigate back to the dashboard page */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate("/dashboard")}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        {/* Display the current book title */}
        <h2
          className="text-base font-semibold text-slate-800 mt-4 truncate"
          title={book.title}
        >
          {book.title}
        </h2>

      </div>


      {/* ================= CHAPTER LIST ================= */}

      {/* Scrollable container for all the chapters */}
      <div className="flex-1 overflow-y-auto">

        {/* DndContext manages drag-and-drop functionality */}
        <DndContext

          // Detect the closest droppable item to the dragged chapter
          collisionDetection={closestCenter}

          // Execute this function when dragging ends
          onDragEnd={handleDragEnd}
        >

          {/* Defines which items are sortable */}
          <SortableContext

            // Unique IDs of all draggable chapters
            items={chapterIds}

            // Chapters are arranged in a vertical list
            strategy={verticalListSortingStrategy}
          >

            <div className="p-4 space-y-2">

              {/* Convert each chapter into a SortableItem component */}
              {book.chapters.map((chapter, index) => (

                <SortableItem

                  // Unique key used by React
                  key={chapter._id || `new-${index}`}

                  // Pass chapter details to the child component
                  chapter={chapter}
                  index={index}

                  // Pass the currently selected chapter index
                  selectedChapterIndex={selectedChapterIndex}

                  // Pass functions for chapter operations
                  onSelectChapter={onSelectChapter}
                  onDeleteChapter={onDeleteChapter}
                  onGenerateChapterContent={onGenerateChapterContent}

                  // Pass AI content generation loading state
                  isGenerating={isGenerating}
                />

              ))}

            </div>

          </SortableContext>

        </DndContext>

      </div>


      {/* ================= SIDEBAR FOOTER ================= */}

      <div className="p-4 border-t border-slate-200">

        {/* Button used to add a new chapter to the book */}
        <Button
          variant="secondary"
          onClick={onAddChapter}
          className="w-full"
          icon={Plus}
        >
          New Chapter
        </Button>

      </div>

    </aside>
  );
};

// Export the sidebar so it can be used in the book editor page
export default ChapterSidebar;