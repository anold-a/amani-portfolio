"use client";

import { useState } from "react";
import { ArrowUp } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "What has Arnold built?",
  "What tech does he use?",
  "Is he open to work?",
];

export default function Ask() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function send(text: string) {
    const q = text.trim();
    if (!q || loading) return;
    const next: Msg[] = [...messages, { role: "user", content: q }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      setMessages([...next, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages([...next, { role: "assistant", content: "Could not reach the server." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="relative z-10 flex min-h-screen items-center px-6 py-16 md:pl-64 md:pr-12">
      <div className="w-full max-w-xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">Ask me anything</p>
        <h2 className="mt-5 font-mono text-4xl text-white">Ask about my work</h2>

        <div className="mt-8 max-h-[50vh] space-y-3 overflow-y-auto">
          {messages.map((m, i) => (
            <p
              key={i}
              className={`whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm ${
                m.role === "user" ? "ml-10 bg-white text-neutral-950" : "mr-10 bg-white/10 text-white/90"
              }`}
            >
              {m.content}
            </p>
          ))}
          {loading && <p className="text-sm text-white/50">Thinking...</p>}
        </div>

        {messages.length === 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => send(s)}
                className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/70 hover:bg-white/10"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <div className="mt-6 flex items-center gap-2 rounded-full border border-white/15 bg-white/4 p-1.5">
          <input
            value={input}
            maxLength={500}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send(input)}
            placeholder="Ask a question..."
            className="flex-1 bg-transparent px-4 text-sm text-white placeholder:text-white/40 focus:outline-none"
          />
          <button
            type="button"
            aria-label="Send"
            onClick={() => send(input)}
            disabled={loading}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-950 disabled:opacity-50"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}