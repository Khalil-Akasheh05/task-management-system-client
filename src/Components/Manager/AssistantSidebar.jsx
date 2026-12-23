import { useEffect, useRef, useState } from "react";
import Button from "react-bootstrap/Button";
import "./css/AssistantSidebar.css";
import api from "../../api/axios";

function AssistantSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef(null);

  // Keep the newest message in view
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "nearest" });
  }, [messages, loading, error, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const message = input.trim();
    if (!message || loading) return;

    setMessages((prev) => [...prev, { sender: "user", text: message }]);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const res = await api.post("/assistant", { message });
      const reply = res.data.reply || "I don't have an answer for that.";
      setMessages((prev) => [...prev, { sender: "ai", text: reply }]);
    } catch (err) {
      if (err.response?.status === 401) {
        setError("Your session has expired. Please log in again.");
      } else {
        setError("The assistant could not answer. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <Button
        variant="primary"
        className="assistant-open-btn"
        onClick={() => setIsOpen(true)}
      >
        Ask AI
      </Button>
    );
  }

  return (
    <aside className="assistant-sidebar" aria-label="AI assistant">
      <div className="assistant-header">
        <h2>AI Assistant</h2>
        <button
          type="button"
          className="assistant-close-btn"
          aria-label="Close AI assistant"
          onClick={() => setIsOpen(false)}
        >
          <i className="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div className="assistant-messages" aria-live="polite">
        {messages.length === 0 && (
          <p className="assistant-hint">
            Ask about your tasks, for example: "Which tasks are overdue?"
          </p>
        )}
        {messages.map((message, index) => (
          <p key={index} className={`assistant-message ${message.sender}`}>
            {message.text}
          </p>
        ))}
        {loading && <p className="assistant-message ai">Thinking...</p>}
        {error && (
          <p className="assistant-error" role="alert">
            {error}
          </p>
        )}
        <div ref={bottomRef}></div>
      </div>

      <form className="assistant-form" onSubmit={handleSubmit}>
        <input
          type="text"
          aria-label="Your message"
          placeholder="Ask a question..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoFocus
        />
        <Button
          type="submit"
          variant="primary"
          className="assistant-send-btn"
          disabled={loading || !input.trim()}
        >
          Send
        </Button>
      </form>
    </aside>
  );
}

export default AssistantSidebar;
