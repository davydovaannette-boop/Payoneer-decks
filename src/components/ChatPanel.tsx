"use client";
import { useState, useRef, useEffect } from "react";
import type { ChatMessage } from "@/types/slides";

interface Props {
  messages: ChatMessage[];
  onSend: (text: string) => void;
  loading: boolean;
}

export default function ChatPanel({ messages, onSend, loading }: Props) {
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = () => {
    const t = input.trim();
    if (!t || loading) return;
    setInput("");
    onSend(t);
  };

  return (
    <div style={{
      width: 340, background: "#fff", borderLeft: "1px solid #E9E9E9",
      display: "flex", flexDirection: "column", flexShrink: 0,
    }}>
      {/* Header */}
      <div style={{
        padding: "18px 20px", borderBottom: "1px solid #E9E9E9",
        display: "flex", alignItems: "center", gap: 10,
      }}>
        <div style={{
          width: 32, height: 32, background: "#1E1E28", borderRadius: 8,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 4h10M3 8h7M3 12h5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#1E1E28" }}>Design assistant</div>
          <div style={{ fontSize: 11, color: "#78787E" }}>Ask to change any slide</div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 16px 8px" }}>
        {messages.length === 0 && (
          <div style={{ color: "#A5A5A9", fontSize: 13, lineHeight: 1.6, textAlign: "center", padding: "24px 8px" }}>
            <div style={{ marginBottom: 16 }}>👋 Ask me to adjust any slide.</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {["Make slide 1 the cover with our Q2 theme", "Turn slide 3 into a big stat slide", "Add a closing CTA at the end", "Change the eyebrow on slide 2 to 'Key metrics'"].map((tip) => (
                <button key={tip} onClick={() => { setInput(tip); }} style={{
                  all: "unset", cursor: "pointer", padding: "8px 12px",
                  background: "#F1F2F7", borderRadius: 8, fontSize: 12,
                  color: "#4B4B53", textAlign: "left", transition: "background 0.1s",
                }}>
                  {tip}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m) => (
          <div key={m.id} style={{ marginBottom: 12 }}>
            <div style={{
              display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start",
            }}>
              <div style={{
                maxWidth: "85%",
                padding: "10px 14px",
                borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                background: m.role === "user" ? "#1E1E28" : "#F1F2F7",
                color: m.role === "user" ? "#fff" : "#1E1E28",
                fontSize: 13, lineHeight: 1.55,
              }}>
                {m.content}
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex", gap: 4, padding: "8px 4px" }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{
                width: 6, height: 6, borderRadius: "50%", background: "#A5A5A9",
                animation: `bounce 1.2s ${i * 0.2}s infinite`,
              }} />
            ))}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ padding: "12px 16px 16px", borderTop: "1px solid #E9E9E9" }}>
        <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
            placeholder="Describe changes…"
            rows={2}
            style={{
              flex: 1, resize: "none", border: "1.5px solid #E9E9E9",
              borderRadius: 10, padding: "10px 12px", fontSize: 13,
              fontFamily: "var(--font-payo)", color: "#1E1E28", outline: "none",
              background: "#fff", lineHeight: 1.5,
            }}
          />
          <button
            onClick={send}
            disabled={!input.trim() || loading}
            style={{
              width: 38, height: 38, background: input.trim() && !loading ? "#0033FF" : "#E9E9E9",
              border: "none", borderRadius: 10, cursor: input.trim() && !loading ? "pointer" : "default",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "background 0.15s", flexShrink: 0,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke={input.trim() && !loading ? "white" : "#A5A5A9"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        <div style={{ fontSize: 11, color: "#A5A5A9", marginTop: 6 }}>Enter to send · Shift+Enter for new line</div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0.8); opacity: 0.5; }
          40% { transform: scale(1.2); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
