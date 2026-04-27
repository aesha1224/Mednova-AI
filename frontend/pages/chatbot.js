import { useMemo, useRef, useState } from "react";

import Navbar from "../components/Navbar";
import { sendChatMessage, uploadKnowledgeDoc } from "../services/api";

export default function ChatbotPage() {
  const initialMessages = [
    { role: "assistant", content: "Hi there! How are you feeling today?" },
    { role: "assistant", content: "I am here to listen. You can share anything that is troubling you." }
  ];
  const [messages, setMessages] = useState(initialMessages);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const fileInputRef = useRef(null);
  const sessionId = useMemo(() => `session-${Date.now()}`, []);

  const renderInline = (line) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={`b-${index}`} className="font-semibold text-accent">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={`t-${index}`}>{part}</span>;
    });
  };

  const renderMessage = (content) => {
    const lines = String(content).split("\n").filter((line) => line.trim().length > 0);
    return lines.map((line, index) => {
      const trimmed = line.trim();
      const numbered = /^\d+\.\s/.test(trimmed);
      const bulleted = /^[-*]\s/.test(trimmed);
      if (numbered || bulleted) {
        const textOnly = trimmed.replace(/^\d+\.\s|^[-*]\s/, "");
        return (
          <p key={`line-${index}`} className="mt-1 leading-relaxed">
            <span className="mr-1 text-textSecondary">•</span>
            {renderInline(textOnly)}
          </p>
        );
      }
      return (
        <p key={`line-${index}`} className="leading-relaxed">
          {renderInline(trimmed)}
        </p>
      );
    });
  };

  const onSend = async (message) => {
    setMessages((prev) => [...prev, { role: "user", content: message }]);
    setLoading(true);
    try {
      const response = await sendChatMessage({ session_id: sessionId, message, use_rag: true });
      setMessages((prev) => [...prev, { role: "assistant", content: response.data.answer }]);
    } finally {
      setLoading(false);
    }
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!text.trim()) return;
    const outgoing = text;
    setText("");
    await onSend(outgoing);
  };

  const onUpload = async (file) => {
    const response = await uploadKnowledgeDoc(file);
    setStatus(`Indexed ${response.data.chunks} chunks from ${response.data.filename}`);
  };

  const onUploadClick = () => {
    fileInputRef.current?.click();
  };

  const onResetChat = () => {
    setMessages(initialMessages);
    setStatus("Started a new chat session.");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="chat-canvas mx-auto max-w-[1500px] overflow-hidden rounded-xl border border-primary/20 bg-card shadow-lg">
        <div className="flex items-center justify-between bg-gradient-to-r from-primary to-accent px-4 py-3 text-textMain">
          <div>
            <h1 className="font-display text-3xl font-bold md:text-4xl">Mental Health Support</h1>
            <p className="text-xs text-textMain/90">AI-powered support conversation</p>
          </div>
        </div>
        {status && <p className="bg-primary/20 px-4 py-2 text-sm font-semibold text-accent">{status}</p>}

        <div className="chat-pattern h-[78vh] overflow-y-auto px-4 py-4 md:px-6 bg-background/50">
          <div className="space-y-4">
            {messages.map((msg, index) => (
              <div key={`${msg.role}-${index}`} className={msg.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={`max-w-[80%] rounded-xl px-4 py-3 text-base leading-relaxed shadow-sm md:max-w-[70%] md:text-lg transition-all duration-300 ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-primary to-accent text-textMain"
                      : "bg-card text-textMain border border-primary/20"
                  }`}
                >
                  {msg.role === "assistant" ? renderMessage(msg.content) : msg.content}
                  <div className={`mt-1 text-[10px] ${msg.role === "user" ? "text-textMain/70" : "text-textSecondary"}`}>
                    {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={submit} className="flex items-center gap-3 border-t border-primary/20 bg-card/80 px-3 py-3">
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.txt,.md"
            className="hidden"
            onChange={(event) => {
              const selected = event.target.files?.[0];
              if (selected) onUpload(selected);
              event.target.value = "";
            }}
          />
          <button
            type="button"
            title="Upload RAG document"
            onClick={onUploadClick}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-accent transition-all duration-300 hover:bg-primary/40"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <path d="M17 8l-5-5-5 5" />
              <path d="M12 3v12" />
            </svg>
          </button>
          <button
            type="button"
            title="Start a new chat"
            onClick={onResetChat}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-accent transition-all duration-300 hover:bg-primary/40"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12a9 9 0 1 1-2.64-6.36" />
              <path d="M21 3v6h-6" />
            </svg>
          </button>
          <input
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Type your message..."
            className="flex-1 rounded-full border border-primary/30 bg-background px-4 py-3 text-base text-textMain placeholder:text-textSecondary focus:border-accent focus:outline-none transition-all duration-300 md:text-lg"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-full bg-gradient-to-r from-primary to-accent px-5 py-3 text-base font-semibold text-textMain transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 disabled:opacity-60 md:text-lg"
          >
            {loading ? "..." : "➤"}
          </button>
        </form>
      </main>
    </div>
  );
}
