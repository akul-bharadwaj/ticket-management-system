import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { sendChatMessage } from "../services/chatApi";

const createMessage = (role, content) => ({
  id: crypto.randomUUID(),
  role,
  content,
});

function HelpAssistant() {
  const { user } = useAuth();

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");

  const welcomeText = useMemo(() => {
    if (!user) {
      return (
        "Hi! I’m the TicketFlow Assistant. " +
        "I can explain account access, user roles and the ticket workflow."
      );
    }

    if (user.role === "admin") {
      return (
        `Hi ${user.name}! I can help you create requester and ` +
        "employee accounts or explain role permissions."
      );
    }

    if (user.role === "employee") {
      return (
        `Hi ${user.name}! I can help with the Level ${user.employeeLevel} ` +
        "ticket queue, processing and resolution workflow."
      );
    }

    return (
      `Hi ${user.name}! I can help you create, track and close ` +
      "your TicketFlow tickets."
    );
  }, [user]);

  const presetQuestions = useMemo(() => {
    if (!user) {
      return [
        "How do I get an account?",
        "What are the user roles?",
        "How does the ticket workflow work?",
      ];
    }

    if (user.role === "admin") {
      return [
        "How do I create a requester account?",
        "How do I create an employee account?",
        "How are employee levels assigned?",
      ];
    }

    if (user.role === "employee") {
      return [
        "How do I process a ticket?",
        "Which tickets can I access?",
        "When can I resolve a ticket?",
      ];
    }

    return [
      "How do I create a ticket?",
      "How can I track my ticket?",
      "How do I close a resolved ticket?",
    ];
  }, [user]);

  useEffect(() => {
    setMessages([createMessage("assistant", welcomeText)]);
    setInput("");
    setError("");
  }, [welcomeText]);

  const handleSend = async (messageText = input) => {
    const trimmedMessage = messageText.trim();

    if (!trimmedMessage || isSending) {
      return;
    }

    const userMessage = createMessage("user", trimmedMessage);

    setMessages((previousMessages) => [
      ...previousMessages,
      userMessage,
    ]);

    setInput("");
    setError("");
    setIsSending(true);

    try {
      const history = messages.map(({ role, content }) => ({
        role,
        content,
      }));

      const response = await sendChatMessage({
        message: trimmedMessage,
        history,
      });

      setMessages((previousMessages) => [
        ...previousMessages,
        createMessage("assistant", response.reply),
      ]);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    handleSend();
  };

  const handleInputKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <aside className="help-assistant">
      {isOpen && (
        <section
          className="assistant-panel"
          aria-label="TicketFlow help assistant"
        >
          <header className="assistant-header">
            <div>
              <h2>TicketFlow Assistant</h2>
              <p>Application help</p>
            </div>

            <button
              type="button"
              className="assistant-close-button"
              aria-label="Close help assistant"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>
          </header>

          <div className="assistant-messages" aria-live="polite">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`assistant-message ${message.role}`}
              >
                {message.content}
              </div>
            ))}

            {isSending && (
              <div className="assistant-message assistant">
                Thinking...
              </div>
            )}
          </div>

          <div className="assistant-presets">
            {presetQuestions.map((question) => (
              <button
                type="button"
                key={question}
                disabled={isSending}
                onClick={() => handleSend(question)}
              >
                {question}
              </button>
            ))}
          </div>

          {error && (
            <p className="assistant-error">
              {error}
            </p>
          )}

          <form
            className="assistant-input-form"
            onSubmit={handleSubmit}
          >
            <textarea
              rows="2"
              value={input}
              maxLength="1000"
              placeholder="Ask about TicketFlow..."
              aria-label="Chat message"
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleInputKeyDown}
            />

            <button
              type="submit"
              disabled={!input.trim() || isSending}
            >
              Send
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="help-button"
        aria-expanded={isOpen}
        aria-label={
          isOpen
            ? "Close TicketFlow assistant"
            : "Open TicketFlow assistant"
        }
        onClick={() => setIsOpen((previousState) => !previousState)}
      >
        {isOpen ? "Close" : "Help"}
      </button>
    </aside>
  );
}

export default HelpAssistant;