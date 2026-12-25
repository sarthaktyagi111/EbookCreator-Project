
// Import GoogleGenAI class from the Google Gemini SDK
// This allows our backend to communicate with Google's Gemini AI model
const { GoogleGenAI } = require("@google/genai");

// Initialize Google Gemini AI using the API key stored in the .env file
// The API key is used to authenticate our application with Google's AI service
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});


// @desc    Generate a book outline
// @route   POST /api/ai/generate-outline
// @access  Private (Only logged-in users can use this feature)
const generateOutline = async (req, res) => {
  try {
        const { topic, style, numChapters, description } = req.body;

    if (!topic) {
      return res.status(400).json({ message: "Please provide a topic" });
    }

    const prompt = `You are a professional book writer. Generate a detailed outline for a book on the topic "${topic}". The outline should include ${numChapters} chapters, each with a title and a brief description. The writing style should be "${style}". The overall book description is: "${description}". Please provide the outline in JSON format as an array of chapters, where each chapter is an object with "title" and "description" properties.
    output format: JSON array of chapters.
    Example string: [{"title": "Chapter 1", "description": "Description for Chapter 1"}, {"title": "Chapter 2", "description": "Description for Chapter 2"}]
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: prompt,
    });

    const text = response.text;

    // Find and extract the JSON array from the response text
    const startIndex = text.indexOf("[");
    // mid-edit on screen: `co`
    // AI logic for generating a book outline will be written here
    // The frontend will send book details through req.body
    // We will use the Gemini API to generate an outline based on those details
    // Finally, the generated outline will be sent back to the frontend
      const endIndex = text.lastIndexOf("]") + 1;

    if (startIndex === -1 || endIndex === -1) {
      console.error("Failed to find JSON array in AI response:", text);
      return res.status(500).json({ message: "Failed to generate outline" });
    }
    const jsonArrayString = text.substring(startIndex, endIndex);
    // validate that the extracted string is a valid JSON array
    try{
      const outline = JSON.parse(jsonArrayString);
      res.status(200).json({ outline });
    } catch (parseError) {
      console.error("Failed to parse JSON array:", parseError);
      return res.status(500).json({ message: "Failed to parse outline" });
    }
  } catch (error) {

    // Print the actual error in the backend terminal for debugging
    console.error("Error generating outline:", error);

    // If something goes wrong during AI outline generation,
    // send a 500 Internal Server Error response to the frontend
    res
      .status(500)
      .json({ message: "Server error during AI outline generation" });
  }
};


// @desc    Generate content for a chapter
// @route   POST /api/ai/generate-chapter-content
// @access  Private (Only logged-in users can use this feature)
const generateChapterContent = async (req, res) => {
  try {
        const { chapterTitle, chapterDescription, style } = req.body;

    if (!chapterTitle) {
      return res
        .status(400)
        .json({ message: "Please provide a chapter title" });
    }

    const prompt = `You are an expert writer specializing in ${style} content. Write a clear, engaging chapter for a book with the following details:

Chapter Title: "${chapterTitle}"
${chapterDescription ? `Chapter Description: "${chapterDescription}"` : ""}
Writing Style: ${style}

Requirements:
- Write comprehensive, well-structured content in Markdown format.
- Include clear headings (##, ###), paragraphs, and bullet points where appropriate.
- Do not include the main chapter title again at the very top as an H1.
- Keep the tone consistent with the ${style} style.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: prompt,
    });

    res.status(200).json({ content: response.text });
    // AI logic for generating chapter content will be written here
    // The frontend will send chapter details through req.body
    // We will send these details to Gemini AI to generate chapter content
    // The generated chapter content will then be returned to the frontend

  } catch (error) {

    // Print the actual error in the backend terminal for debugging
    console.error("Error generating chapter:", error);

    // If something goes wrong during AI chapter generation,
    // send a 500 Internal Server Error response to the frontend
    res
      .status(500)
      .json({ message: "Server error during AI chapter generation" });
  }
};


// Export both controller functions
// These functions can now be imported and connected to API routes in aiRoutes.js
module.exports = {
  generateOutline,
  generateChapterContent,
};
