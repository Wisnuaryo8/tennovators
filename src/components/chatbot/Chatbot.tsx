"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Icon } from "@/components/Icon";
import { replyTo, starterHistory, topics } from "./script";
import s from "./chatbot.module.css";

type Message = { id: number; from: "user" | "bot"; text: string };
type Conversation = { id: number; title: string; messages: Message[] };

let nextId = 1;
const uid = () => nextId++;

function seed(title: string): Conversation {
  return {
    id: uid(),
    title,
    messages: [
      { id: uid(), from: "user", text: title },
      { id: uid(), from: "bot", text: replyTo(title) },
    ],
  };
}

export function Chatbot() {
  const inputId = useId();
  const [history, setHistory] = useState<Conversation[]>(() => starterHistory.map(seed));
  const [activeId, setActiveId] = useState<number | null>(null);
  const [draft, setDraft] = useState("");
  const [query, setQuery] = useState("");
  const [typing, setTyping] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const active = history.find((c) => c.id === activeId) ?? null;
  const visibleHistory = history.filter((c) => c.title.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [active?.messages.length, typing]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || typing) return;
    const userMessage: Message = { id: uid(), from: "user", text: trimmed };
    let convoId = activeId;
    if (convoId === null || !history.some((c) => c.id === convoId)) {
      const convo: Conversation = { id: uid(), title: trimmed, messages: [userMessage] };
      convoId = convo.id;
      setHistory((h) => [convo, ...h]);
      setActiveId(convo.id);
    } else {
      const id = convoId;
      setHistory((h) => h.map((c) => (c.id === id ? { ...c, messages: [...c.messages, userMessage] } : c)));
    }
    setDraft("");
    setTyping(true);
    const id = convoId;
    timer.current = setTimeout(() => {
      setHistory((h) =>
        h.map((c) => (c.id === id ? { ...c, messages: [...c.messages, { id: uid(), from: "bot", text: replyTo(trimmed) }] } : c)),
      );
      setTyping(false);
    }, 700);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send(draft);
  }

  function newChat() {
    setActiveId(null);
    setDraft("");
    inputRef.current?.focus();
  }

  function clearAll() {
    if (timer.current) clearTimeout(timer.current);
    setTyping(false);
    setHistory([]);
    setActiveId(null);
  }

  return (
    <div className={s.page}>
      <div className={s.head}>
        <h1 className={s.title}>Chatbot</h1>
        <form className={s.search} role="search" onSubmit={(e) => e.preventDefault()}>
          <input
            type="search"
            placeholder="Search Conversation"
            aria-label="Search conversation"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" aria-label="Search">
            <Icon name="search-button" size={34} />
          </button>
        </form>
      </div>

      <div className={s.body}>
        <aside className={s.side} aria-label="Conversations">
          <button type="button" className={s.newChat} onClick={newChat}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
              <path d="M8 2.5v11M2.5 8h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            New chat
          </button>
          <ul className={s.history}>
            {visibleHistory.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  className={s.historyItem}
                  aria-current={c.id === activeId ? "true" : undefined}
                  onClick={() => setActiveId(c.id)}
                >
                  <Icon name="chat-bubble" size={19} />
                  <span>{c.title}</span>
                </button>
              </li>
            ))}
            {visibleHistory.length === 0 && (
              <li className={s.historyEmpty}>{history.length === 0 ? "No conversations yet." : "No conversation matches that search."}</li>
            )}
          </ul>
          <button type="button" className={s.clear} onClick={clearAll} disabled={history.length === 0}>
            <Icon name="trash" size={19} />
            Clear conversations
          </button>
        </aside>

        <span className={s.divider} aria-hidden />

        <section className={s.main} aria-label={active ? active.title : "New chat"}>
          <div className={s.log} ref={logRef} aria-live="polite">
            {active ? (
              <ol className={s.messages}>
                {active.messages.map((m) => (
                  <li key={m.id} className={s.message} data-from={m.from}>
                    {m.from === "bot" && <Icon name="bot" size={32} className={s.botAvatar} />}
                    <p>
                      <span className="sr-only">{m.from === "bot" ? "Assistant: " : "You: "}</span>
                      {m.text}
                    </p>
                  </li>
                ))}
                {typing && (
                  <li className={s.message} data-from="bot">
                    <Icon name="bot" size={32} className={s.botAvatar} />
                    <p className={s.typing}>
                      <span className="sr-only">Assistant is typing</span>
                      <i />
                      <i />
                      <i />
                    </p>
                  </li>
                )}
              </ol>
            ) : (
              <div className={s.empty}>
                <p className={s.greeting}>
                  <Icon name="bot" size={42} />
                  <span>
                    <b>Hello!</b> What do you want to know?
                  </span>
                </p>
                <div className={s.topics}>
                  {topics.map((t) => (
                    <div key={t.title} className={s.topic}>
                      <div className={s.topicHead}>
                        <Icon name={t.icon} size={25} />
                        <h2>{t.title}</h2>
                      </div>
                      <ul>
                        {t.items.map((item) => (
                          <li key={item}>
                            {t.prompts ? (
                              <button type="button" className={s.topicItem} onClick={() => send(item)}>
                                “{item}”
                              </button>
                            ) : (
                              <p className={s.topicItem}>{item}</p>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <form className={s.composer} onSubmit={onSubmit}>
            <label htmlFor={inputId} className="sr-only">
              Message
            </label>
            <Icon name="composer-tools" width={53} height={22} />
            <input
              id={inputId}
              ref={inputRef}
              placeholder="Type message"
              autoComplete="off"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <button type="submit" className={s.send} aria-label="Send message" disabled={!draft.trim() || typing}>
              <Icon name="send" size={16} />
            </button>
          </form>
          <p className={s.note}>Replies in this prototype are scripted. No AI model is connected.</p>
        </section>
      </div>
    </div>
  );
}
