 "use client";

import { FormEvent, useEffect, useRef, useState } from "react";

type Message = { role: "user" | "assistant"; content: string };

const starters = [
  "Write a Deluge function to find a Contact by email.",
  "Explain how ZOHO.CRM.FUNCTIONS.execute works in a Client Script.",
  "Debug this Deluge error: INVALID_DATA",
  "Show me a safe pattern for handling invokeurl responses."
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), [messages, busy]);

  async function sendMessage(event?: FormEvent, text?: string) {
    event?.preventDefault();
    const prompt = (text ?? input).trim();
    if (!prompt || busy) return;

    const nextMessages: Message[] = [...messages, { role: "user", content: prompt }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setBusy(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "The request failed.");
      setMessages([...nextMessages, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  function resetChat() {
    if (busy) return;
    setMessages([]);
    setError("");
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><div className="brandMark">Z</div><div><strong>Zoho Dev AI</strong><span>Developer assistant</span></div></div>
        <button className="newChat" onClick={resetChat}>＋ New conversation</button>
        <div className="sideSection">
          <p className="sideLabel">SPECIALIZATION</p>
          <div className="sideItem active">⌘ <span>Zoho CRM development</span></div>
          <div className="sideItem">{"</>"} <span>Deluge & functions</span></div>
          <div className="sideItem">JS <span>Client Scripts</span></div>
          <div className="sideItem">↗ <span>API troubleshooting</span></div>
        </div>
        <div className="sideNote">
          <strong>Privacy reminder</strong>
          <p>Do not paste client records, credentials, API keys, or confidential company code unless your organization has approved this AI service.</p>
        </div>
        <div className="sidebarFoot">Powered by your configured Groq model</div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div><span className="mobileBrand">Zoho Dev AI</span><span className="modelPill"><i /> AI assistant</span></div>
          <button className="clearButton" onClick={resetChat}>Clear chat</button>
        </header>

        <div className="conversation">
          {messages.length === 0 ? (
            <div className="welcome">
              <div className="welcomeIcon">✳</div>
              <p className="eyebrow">YOUR ZOHO DEVELOPMENT PARTNER</p>
              <h1>What are we <em>building</em> today?</h1>
              <p className="welcomeText">Ask about Deluge, Zoho CRM Client Scripts, REST APIs, workflows, debugging, or JavaScript.</p>
              <div className="starterGrid">
                {starters.map((item) => <button key={item} className="starter" onClick={() => sendMessage(undefined, item)}>{item}<span>↗</span></button>)}
              </div>
            </div>
          ) : (
            <div className="messages">
              {messages.map((message, index) => (
                <article className={`message ${message.role}`} key={index}>
                  <div className="avatar">{message.role === "user" ? "Y" : "✳"}</div>
                  <div className="messageBody">
                    <div className="messageName">{message.role === "user" ? "You" : "Zoho Dev AI"}</div>
                    <pre>{message.content}</pre>
                  </div>
                </article>
              ))}
              {busy && <div className="typing"><span /><span /><span /> Thinking…</div>}
              <div ref={endRef} />
            </div>
          )}
          {error && <div className="errorBox">{error}</div>}
        </div>

        <div className="composerWrap">
          <form className="composer" onSubmit={(e) => sendMessage(e)}>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
              placeholder="Message Zoho Dev AI… (Enter to send, Shift+Enter for a new line)"
              rows={2}
              maxLength={12000}
              aria-label="Message"
            />
            <div className="composerBottom">
              <span>Review generated code before using it in production.</span>
              <button className="sendButton" type="submit" disabled={!input.trim() || busy}>{busy ? "…" : "Send ↑"}</button>
            </div>
          </form>
          <p className="disclaimer">AI can make mistakes. Verify Deluge syntax, API permissions, and CRM behavior.</p>
        </div>
      </section>
    </main>
  );
}
