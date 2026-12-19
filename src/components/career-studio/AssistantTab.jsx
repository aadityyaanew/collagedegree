"use client";

import { useState } from "react";
import { Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const QUICK_PROMPTS = [
  "Which online degree should I pursue?",
  "Online MBA or MCA for my goals?",
  "How can I improve my ATS score?",
  "What skills am I missing?",
];

export default function AssistantTab({ student }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: `Hi ${student?.name?.split(" ")[0] || "there"}. I can help review your ATS score, skill gaps, and UG/PG degree options for ${student?.targetRole || "your target role"} using your Compare Degree profile.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  const sendQuestion = async (text) => {
    const q = text.trim();
    if (!q || sending) return;
    setMessages((prev) => [...prev, { role: "user", text: q }]);
    setInput("");
    setSending(true);
    try {
      const res = await fetch("/api/career-studio/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply || data.error || "Sorry, I couldn't generate a response.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Network error. Please try again." },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-xl overflow-hidden flex flex-col h-[600px]">
      <div className="px-5 py-3.5 border-b border-slate-200/80 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-navy">Career advisor chat</h2>
          <p className="text-[11px] text-slate-500">
            Uses your profile, test results &amp; verified degree catalog
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-500">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Online
        </span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-[#fafbfc]">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] sm:max-w-[75%] rounded-xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                m.role === "user"
                  ? "bg-navy text-white"
                  : "bg-white border border-slate-200/90 text-slate-700"
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
        {sending && (
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Loader2 className="h-3.5 w-3.5 animate-spin text-slate-400" />
            Drafting reply…
          </div>
        )}
      </div>

      {/* Quick Prompts */}
      <div className="px-4 py-2.5 border-t border-slate-100 bg-white flex gap-2 overflow-x-auto no-scrollbar">
        {QUICK_PROMPTS.map((qp) => (
          <button
            key={qp}
            type="button"
            onClick={() => sendQuestion(qp)}
            className="text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-600 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            {qp}
          </button>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendQuestion(input);
        }}
        className="p-3 border-t border-slate-200/80 bg-white flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about roles, ATS, skills, or degrees…"
          className="flex-1 h-10 px-3.5 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy"
        />
        <Button
          type="submit"
          disabled={sending || !input.trim()}
          className="h-10 px-4 rounded-lg bg-crimson hover:bg-crimson-dark text-white shrink-0"
        >
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}
