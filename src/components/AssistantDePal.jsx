import React, { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Sparkles, RotateCcw, Copy, Check } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";

import "highlight.js/styles/github-dark.css";
import "katex/dist/katex.min.css";

const API_BASE = (import.meta.env.VITE_ASSISTANT_API_URL || "https://pal-serveur.vercel.app").replace(/\/$/, "");

const WELCOME = {
  role: "assistant",
  text: "Bonjour ! Je suis l'assistant de Pal, l'assistant du site officiel de l'entreprise Pal. Je peux répondre à vos questions sur l'entreprise, sa vision, ses services et la plateforme Pal."
};

function CodeBlock({ children }) {
  const [copied, setCopied] = useState(false);

  const codeElement = React.Children.toArray(children).find(
    (child) => React.isValidElement(child) && child.type === "code"
  );

  const code = codeElement?.props?.children || "";
  const language = codeElement?.props?.className?.match(/language-([\w-]+)/)?.[1] || "code";

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(String(code).replace(/\n$/, ""));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="pal-md-codeblock">
      <div className="pal-md-code-header">
        <span>{language}</span>
        <button type="button" onClick={copyCode}>
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Copié" : "Copier"}
        </button>
      </div>
      <pre>{children}</pre>
    </div>
  );
}

function MarkdownContent({ content }) {
  return (
    <div className="pal-md-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeHighlight, rehypeKatex]}
        components={{
          h1: ({ children }) => <h1>{children}</h1>,
          h2: ({ children }) => <h2>{children}</h2>,
          h3: ({ children }) => <h3>{children}</h3>,
          p: ({ children }) => <p>{children}</p>,
          ul: ({ children }) => <ul>{children}</ul>,
          ol: ({ children }) => <ol>{children}</ol>,
          li: ({ children }) => <li>{children}</li>,
          blockquote: ({ children }) => <blockquote>{children}</blockquote>,
          a: ({ href, children }) => (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {children}
            </a>
          ),
          table: ({ children }) => (
            <div className="pal-md-table-wrap">
              <table>{children}</table>
            </div>
          ),
          pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
          code: ({ className, children, ...props }) => {
            const isBlock = Boolean(className);
            return isBlock ? (
              <code className={className} {...props}>{children}</code>
            ) : (
              <code className="pal-md-inline-code" {...props}>{children}</code>
            );
          }
        }}
      >
        {content || ""}
      </ReactMarkdown>
    </div>
  );
}

export default function AssistantDePal() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState("");
  const [convId, setConvId] = useState("");
  const [creating, setCreating] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open || convId || creating) return;

    let cancelled = false;
    setCreating(true);
    setError("");

    fetch(`${API_BASE}/api/conversations`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" }
    })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok || !data.success || !data.convId) {
          throw new Error(data.error || "Impossible de démarrer la conversation.");
        }
        if (!cancelled) setConvId(data.convId);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Connexion au serveur impossible.");
      })
      .finally(() => {
        if (!cancelled) setCreating(false);
      });

    return () => { cancelled = true; };
  }, [open, convId]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, status, open]);

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 120);
  }, [open]);

  function startNewConversation() {
    if (sending || creating) return;
    setConvId("");
    setMessages([WELCOME]);
    setError("");
    setStatus("");
  }

  async function sendMessage(event) {
    event?.preventDefault();

    const message = input.trim();
    if (!message || sending || !convId) return;

    setInput("");
    setError("");
    setStatus("L'assistant de Pal prépare une réponse…");
    setSending(true);

    setMessages((current) => [
      ...current,
      { role: "user", text: message },
      { role: "assistant", text: "" }
    ]);

    try {
      const response = await fetch(`${API_BASE}/api/chat`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "text/event-stream"
        },
        body: JSON.stringify({ message, convId })
      });

      if (!response.ok || !response.body) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || `Erreur du serveur (${response.status}).`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let answer = "";
      let streamError = "";

      const handleLine = (line) => {
        if (!line.startsWith("data:")) return;

        const raw = line.slice(5).trim();
        if (!raw) return;

        let eventData;
        try {
          eventData = JSON.parse(raw);
        } catch {
          return;
        }

        if (eventData.content) {
          answer += eventData.content;

          setMessages((current) => {
            const next = [...current];
            const last = next[next.length - 1];

            if (last?.role === "assistant") {
              next[next.length - 1] = { ...last, text: answer };
            }

            return next;
          });

          setStatus("");
        }

        if (eventData.type === "status" && eventData.status) {
          setStatus(eventData.status);
        }

        if (eventData.error) streamError = eventData.error;
      };

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";
        lines.forEach(handleLine);
      }

      buffer += decoder.decode();
      if (buffer.trim()) handleLine(buffer.trim());

      if (streamError) throw new Error(streamError);
      if (!answer) throw new Error("L'assistant n'a pas renvoyé de réponse. Réessayez.");

    } catch (err) {
      setMessages((current) =>
        current[current.length - 1]?.role === "assistant" &&
        !current[current.length - 1].text
          ? current.slice(0, -1)
          : current
      );

      setError(err.message || "Une erreur est survenue.");
    } finally {
      setSending(false);
      setStatus("");
      inputRef.current?.focus();
    }
  }

  return (
    <>
      <button
        type="button"
        className={`pal-assistant-launcher ${open ? "is-open" : ""}`}
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Fermer l'assistant de Pal" : "Ouvrir l'assistant de Pal"}
        aria-expanded={open}
      >
        {open ? (
          <X size={22} />
        ) : (
          <>
            <MessageCircle size={21} />
            <span className="pal-assistant-launcher-spark">
              <Sparkles size={12} />
            </span>
          </>
        )}
      </button>

      {open && (
        <section className="pal-assistant-panel" aria-label="Discussion avec l'assistant de Pal">
          <header className="pal-assistant-header">
            <div className="pal-assistant-avatar"><Sparkles size={20} /></div>

            <div className="pal-assistant-heading">
              <strong>L'assistant de Pal</strong>
              <span><i /> Assistant du site officiel</span>
            </div>

            <button
              type="button"
              className="pal-assistant-reset"
              onClick={startNewConversation}
              disabled={sending || creating}
              aria-label="Nouvelle conversation"
              title="Nouvelle conversation"
            >
              <RotateCcw size={17} />
            </button>

            <button
              type="button"
              className="pal-assistant-close"
              onClick={() => setOpen(false)}
              aria-label="Fermer"
            >
              <X size={19} />
            </button>
          </header>

          <div className="pal-assistant-messages" ref={listRef}>
            <div className="pal-assistant-date">ASSISTANCE PAL</div>

            {messages.map((item, index) => (
              <div
                className={`pal-assistant-message ${item.role}`}
                key={`${index}-${item.role}`}
              >
                {item.role === "assistant" && (
                  <span className="pal-assistant-mini-avatar">
                    <Sparkles size={13} />
                  </span>
                )}

                <div className="pal-assistant-bubble">
                  {item.role === "assistant" ? (
                    item.text ? (
                      <MarkdownContent content={item.text} />
                    ) : (
                      sending && index === messages.length - 1 && (
                        <span className="pal-assistant-typing">
                          <i /><i /><i />
                        </span>
                      )
                    )
                  ) : (
                    item.text
                  )}
                </div>
              </div>
            ))}

            {status && <div className="pal-assistant-status">{status}</div>}
            {creating && <div className="pal-assistant-status">Préparation de la conversation…</div>}
            {error && <div className="pal-assistant-error">{error}</div>}
          </div>

          <form className="pal-assistant-composer" onSubmit={sendMessage}>
            <textarea
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Écrivez votre message…"
              rows={1}
              maxLength={8000}
              disabled={!convId || creating || sending}
              aria-label="Votre message"
            />

            <button
              type="submit"
              disabled={!input.trim() || !convId || creating || sending}
              aria-label="Envoyer le message"
            >
              <Send size={18} />
            </button>
          </form>

          <div className="pal-assistant-disclaimer">
            Les réponses peuvent contenir des erreurs. Ne partagez pas d'informations confidentielles.
          </div>
        </section>
      )}
    </>
  );
}
