import generateAssistantReply from "../services/aiService.js";

const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY_ITEMS = 10;

export const chatWithAssistant = async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message?.trim()) {
      return res.status(400).json({
        success: false,
        message: "A chat message is required",
      });
    }

    if (message.trim().length > MAX_MESSAGE_LENGTH) {
      return res.status(400).json({
        success: false,
        message: `Message must not exceed ${MAX_MESSAGE_LENGTH} characters`,
      });
    }

    if (!Array.isArray(history)) {
      return res.status(400).json({
        success: false,
        message: "Chat history must be an array",
      });
    }

    const validHistory = history
      .filter(
        (entry) =>
          ["user", "assistant"].includes(entry?.role) &&
          typeof entry?.content === "string" &&
          entry.content.trim()
      )
      .slice(-MAX_HISTORY_ITEMS)
      .map((entry) => ({
        role: entry.role,
        content: entry.content.trim().slice(0, MAX_MESSAGE_LENGTH),
      }));

    const reply = await generateAssistantReply({
      message: message.trim(),
      history: validHistory,
      user: req.user || null,
    });

    return res.status(200).json({
      success: true,
      reply,
    });
  } catch (error) {
    console.error("Chat assistant error:", error);

    if (error.message?.includes("GEMINI_API_KEY")) {
      return res.status(503).json({
        success: false,
        message: "The help assistant is not configured",
      });
    }

    return res.status(502).json({
      success: false,
      message:
        "The help assistant is temporarily unavailable. Please try again.",
    });
  }
};