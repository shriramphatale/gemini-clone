/* IMPORTANT: 
  1. Move imports to the very top.
  2. Use GoogleGenerativeAI from the web-friendly package.
*/
import { GoogleGenerativeAI } from "@google/generative-ai";

// ⚠️ Replace with your NEW key (do not use the leaked one)
const apiKey = "AIzaSyDGkB5MXOwBe8CuPGlW4S97nGMWC9l9ppY"; 

const genAI = new GoogleGenerativeAI(apiKey);

// Using 'gemini-1.5-flash' or 'gemini-pro' is generally more stable for clones
// You can try "gemini-2.0-flash-exp" if you specifically need the new experimental model
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

async function runChat(prompt) {
  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    console.log(text);
    return response.text(); // Return the text so your UI can use it
  } catch (error) {
    console.error("Error generating content:", error);
    return error;
  }
}

export default runChat;