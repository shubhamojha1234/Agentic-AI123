
// import express from "express";
// import dotenv from "dotenv";
// import { GoogleGenAI } from "@google/genai";

// dotenv.config();

// const app = express();
// app.use(express.json());

// const ai = new GoogleGenAI({
//     apiKey: process.env.GEMINI_API_KEY
// });

// app.get("/", (req, res) => {
//     res.send("Agentic AI server is running!");
// });

// app.post("/chat", async (req, res) => {
//     try {
//         const { prompt } = req.body;

//         if (!prompt || typeof prompt !== "string") {
//             return res.status(400).json({
//                 error: "Prompt is required"
//             });
//         }

//         console.log("User prompt:", prompt);

//         const response = await ai.models.generateContent({
//             model: "gemini-2.5-flash",
//             contents: "hello world"
//         });

//         res.json({
//             success: true,
//             answer: response.text
//         });

//     } catch (error) {
//         console.error("Gemini Error:", error.message);

//         res.status(error.status || 500).json({
//             success: false,
//             error: error.message
//         });
//     }
// });

// const PORT = process.env.PORT || 8000;

// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
// });

import express from "express"
import dotenv from "dotenv"

dotenv.config()

//import { GoogleGenAI } from "@google/genai";
//import { ChatGoogle } from "@langchain/google";
import { ChatGroq } from "@langchain/groq"

const app = express()

const port = process.env.PORT || 5000

app.use(express.json())



//langchain

app.post("/chat", async (req, res) => {
  const { prompt } = req.body;
  const ai = new ChatGroq({
    model: "openai/gpt-oss-120b",
  });

  const result = await ai.invoke([
    {
      role: "system",
      content: "you are jarvis and my assistant",
    },
    {
      role: "human",
      content: prompt,
    },
  ]);
  return res.json(result.content);
});

app.listen(port, () => {
  console.log("server started at ", port)
}) 