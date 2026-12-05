"use client";

import { useState } from "react";
import { Sparkles, Send } from "@/components/icons";

export default function AIPage() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([
    { role: "assistant", content: "Hello! I'm your MedFlow AI tutor. I can explain cardiac development, generate questions from your lectures, help plan your study schedule, or analyze study guides. What would you like to work on?" },
  ]);

  const handleSend = async () => {
    if (!message.trim()) return;
    const userMsg = message;
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setMessage("");

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg }),
      });
      const data = await res.json();
      const reply = data.reply || data.error || data.detail || "Unexpected response";
      setMessages(prev => [...prev, { role: "assistant", content: reply + (data.suggestion ? " " + data.suggestion : "") }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "Unable to reach the AI service. Check your connection and that the server is running." }]);
    }
  };

  return (
    <div className="max-w-2xl mx-auto flex flex-col h-[calc(100vh-8rem)] md:h-[calc(100vh-4rem)] pb-20 md:pb-6">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="h-5 w-5 text-primary" />
        <h1 className="text-2xl font-semibold">AI Tutor</h1>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                msg.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Explain cardiac looping, generate MCQs, plan my week..."
          className="flex-1 px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <button
          onClick={handleSend}
          className="p-3 rounded-xl bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
        >
          <Send className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
