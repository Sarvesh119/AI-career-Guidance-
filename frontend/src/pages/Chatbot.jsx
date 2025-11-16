import React, { useState } from "react";
import { loadProfile } from "../services/storage";

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const profile = loadProfile();

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/chatbot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ message: input, profile }),
      });
      const data = await res.json();
      const botMessage = { sender: "bot", text: data.reply };
      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "⚠️ Error connecting to AI assistant." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow mt-6">
      <h4 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">
        💬 Career Chatbot
      </h4>
      <div className="h-60 overflow-y-auto border p-2 rounded mb-2 bg-gray-50 dark:bg-gray-700">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`my-1 ${
              msg.sender === "user"
                ? "text-right text-blue-600"
                : "text-left text-gray-900 dark:text-gray-100"
            }`}
          >
            <span
              className={`inline-block px-2 py-1 rounded-lg ${
                msg.sender === "user"
                  ? "bg-blue-100 dark:bg-blue-600"
                  : "bg-gray-200 dark:bg-gray-600"
              }`}
            >
              {msg.text}
            </span>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Ask about your career..."
          className="flex-1 border p-2 rounded dark:bg-gray-700 dark:text-white"
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {loading ? "..." : "Send"}
        </button>
      </div>
    </div>
  );
}
