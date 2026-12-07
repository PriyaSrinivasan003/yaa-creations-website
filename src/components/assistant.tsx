"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, Sparkles, X } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

const suggestions = ["How can AI help my business?", "Tell me about your products", "I need a mobile app"];

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, open]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    const history: Message[] = [...messages, { role: "user", content }];
    const show = (reply: string) => setMessages([...history, { role: "assistant", content: reply }]);
    setInput("");
    setBusy(true);
    show("");
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-11) }),
      });
      if (!res.ok || !res.body) throw new Error(await res.text());
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      let reply = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += value;
        show(reply);
      }
    } catch (error) {
      show((error instanceof Error && error.message) || "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="fixed bottom-5 end-5 z-50 flex min-h-13 items-center gap-2 rounded-full bg-ink ps-5 pe-[22px] text-sm font-semibold text-white shadow-xl shadow-ink/30">
        <Sparkles size={18} strokeWidth={2} absoluteStrokeWidth className="text-brand-orange" aria-hidden />
        Ask Yaa AI
      </button>
    );
  }

  return (
    <div role="dialog" aria-label="Yaa AI assistant" onKeyDown={(e) => e.key === "Escape" && setOpen(false)} className="card fixed inset-x-3 bottom-3 z-50 flex h-[min(36rem,calc(100dvh-1.5rem))] flex-col rounded-3xl p-2 shadow-2xl! sm:start-auto sm:end-5 sm:bottom-5 sm:w-96">
      <div className="on-dark flex items-center justify-between rounded-2xl bg-ink py-2 ps-4 pe-2 text-white">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <Sparkles size={16} strokeWidth={2} absoluteStrokeWidth className="text-brand-orange" aria-hidden />
          Yaa AI
        </p>
        <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant" className="grid size-10 place-items-center rounded-lg hover:bg-white/10">
          <X size={18} aria-hidden />
        </button>
      </div>
      <div ref={logRef} className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-3 text-sm" aria-live="polite" aria-busy={busy}>
        {messages.length === 0 && (
          <>
            <p className="text-muted">Hi! Ask about our services, products or how to start a project. AI answers can be wrong, so please don’t share sensitive information.</p>
            {suggestions.map((s) => (
              <button key={s} type="button" onClick={() => send(s)} className="block rounded-full bg-mist px-4 py-2.5 text-start font-medium hover:bg-[#ecebf6]">
                {s}
              </button>
            ))}
          </>
        )}
        {messages.map((m, i) => (
          <p key={i} className={`w-fit max-w-[90%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 ${m.role === "user" ? "ms-auto bg-ink text-white" : "bg-mist"}`}>
            {m.content || "Thinking…"}
          </p>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2 p-1">
        <input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} maxLength={1000} aria-label="Your question" placeholder="Ask a question" className="min-h-11 min-w-0 flex-1 rounded-full border border-[#8a86a3] px-4 text-base sm:text-sm" />
        <button type="submit" disabled={busy || !input.trim()} aria-label="Send" className="grid size-11 place-items-center rounded-full bg-ink text-white disabled:opacity-40">
          <ArrowUp size={18} strokeWidth={2} absoluteStrokeWidth aria-hidden />
        </button>
      </form>
    </div>
  );
}
