// src/components/Chatbot.jsx
import { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";

export default function Chatbot({ sessionId = "4" }) {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "¡Hola! ¿En qué puedo ayudarte hoy? 😊" },
  ]);
  const [input, setInput] = useState("");
  const chatRef = useRef(null);

  const scrollToBottom = () => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  };

  useEffect(() => scrollToBottom(), [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { sender: "user", text: input }]);

    try {
      const res = await fetch(
        "http://localhost:5678/webhook/dde90d03-ed7b-4021-9d32-2b367e8f6587",
        {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ sessionId, chatInput: input, provider: "n8n" }),
        }
      );

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: data.output || "No pude obtener una respuesta 🤖" },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Error al conectar con el servidor 😓" },
      ]);
    }

    setInput("");
  };

  const handleKey = (e) => e.key === "Enter" && sendMessage();

  return (
    <div
      style={{
        width: "380px",
        height: "500px",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        display: "flex",
        flexDirection: "column",
        background: "#ffffff",
        border: "1px solid #e5e5e5",
        fontFamily: "Arial, sans-serif",
        position: "fixed",
        bottom: "20px",
        right: "20px",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          padding: "15px",
          background: "#007bff",
          color: "white",
          fontSize: "18px",
          fontWeight: "bold",
          textAlign: "center",
        }}
      >
        💬 Soporte
      </div>

      <div
        ref={chatRef}
        style={{ flex: 1, padding: "15px", overflowY: "auto", background: "#f7f9fc" }}
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent: msg.sender === "user" ? "flex-end" : "flex-start",
              marginBottom: "10px",
            }}
          >
            <div
              style={{
                maxWidth: "75%",
                padding: "12px 16px",
                borderRadius: "16px",
                background:
                  msg.sender === "user"
                    ? "#007bff"
                    : "linear-gradient(135deg, #ececec, #ffffff)",
                color: msg.sender === "user" ? "white" : "#333",
                boxShadow:
                  msg.sender === "user"
                    ? "0 2px 6px rgba(0,123,255,0.3)"
                    : "0 2px 6px rgba(0,0,0,0.1)",
                whiteSpace: "pre-wrap",
                lineHeight: "1.4",
              }}
            >
              <ReactMarkdown>{msg.text}</ReactMarkdown>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          padding: "10px",
          display: "flex",
          gap: "10px",
          borderTop: "1px solid #e5e5e5",
          background: "#fff",
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Escribe un mensaje..."
          style={{
            flex: 1,
            padding: "12px",
            borderRadius: "20px",
            border: "1px solid #ccc",
            outline: "none",
          }}
        />
        <button
          onClick={sendMessage}
          style={{
            padding: "10px 18px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "20px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          ➤
        </button>
      </div>
    </div>
  );
}
