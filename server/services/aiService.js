import { GoogleGenAI } from "@google/genai";
import buildSystemInstruction from "../prompts/chatbotPrompt.js";

let aiClient = null;

const getAIClient = () => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error(
      "GEMINI_API_KEY is missing. Add it to server/.env and restart the server."
    );
  }

  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });
  }

  return aiClient;
};

const formatConversation = (message, history = []) => {
  const conversation = history.map((entry) => ({
    role: entry.role === "assistant" ? "model" : "user",
    parts: [
      {
        text: entry.content,
      },
    ],
  }));

  conversation.push({
    role: "user",
    parts: [
      {
        text: message,
      },
    ],
  });

  return conversation;
};

export const generateAssistantReply = async ({
  message,
  history = [],
  user = null,
}) => {
  const ai = getAIClient();

  const response = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL || "gemini-3.1-flash-lite",

    contents: formatConversation(message, history),

    config: {
      systemInstruction: buildSystemInstruction(user),
      temperature: 0.3,
      maxOutputTokens: 400,
    },
  });

  const reply = response.text?.trim();

  if (!reply) {
    throw new Error("Gemini returned an empty response");
  }

  return reply;
};

export default generateAssistantReply;