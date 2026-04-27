import { useState } from "react";

export default function ChatBox({ onSend, messages, loading }) {
  const [message, setMessage] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    if (!message.trim()) {
      return;
    }
    const value = message;
    setMessage("");
    await onSend(value);
  };

  return (
    <div className="rounded-2xl border border-primary/20 bg-card p-5 shadow-xl">
      <div className="mb-4 h-80 space-y-3 overflow-y-auto rounded-xl bg-background p-4">
        {messages.length === 0 && <p className="text-sm text-textSecondary\">Start a conversation with MedNova AI.</p>}
        {messages.map((msg, index) => (
          <div key={`${msg.role}-${index}`} className={msg.role === "user" ? "text-right" : "text-left"}>
            <span
              className={`inline-block max-w-[85%] rounded-xl px-3 py-2 text-sm transition-all duration-300 ${
                msg.role === "user" ? "bg-gradient-to-r from-primary to-accent text-textMain" : "bg-card text-textMain border border-primary/20"
              }`}
            >
              {msg.content}
            </span>
          </div>
        ))}
      </div>
      <form onSubmit={submit} className="flex gap-3">
        <input
          className="flex-1 rounded-xl border border-primary/30 bg-background px-4 py-3 text-textMain placeholder:text-textSecondary focus:border-accent focus:outline-none transition-all duration-300"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Share how you're feeling..."
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-gradient-to-r from-primary to-accent px-5 py-3 font-semibold text-textMain transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 disabled:opacity-60"
        >
          {loading ? "Sending..." : "Send"}
        </button>
      </form>
    </div>
  );
}
