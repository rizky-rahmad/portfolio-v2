// components/chatbot/ChatBotWidget.tsx
"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { m, AnimatePresence } from "framer-motion";
import {
  BotMessageSquare,
  X,
  SendHorizontal,
  Loader2,
  MessageCircleQuestion,
  Trash2,
} from "lucide-react";
import ReactMarkdown from "react-markdown";

import {
  clearHistory as clearStoredHistory,
  loadHistory,
  saveHistory,
  type Message,
} from "@/lib/chat-history";
import { useLanguage } from "@/components/language-provider";
import { COPY } from "@/lib/i18n";

export function ChatbotWidget() {
  const { locale, t } = useLanguage();
  const [isMounted, setIsMounted] = useState(false);
  const [isDemosRoute, setIsDemosRoute] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", content: t.chatbot.greeting },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = loadHistory();
    if (saved) setMessages(saved);
    setIsDemosRoute(window.location.pathname.startsWith("/demos"));
    setIsMounted(true);

    const handleOpenEvent = () => setIsOpen(true);
    window.addEventListener("open-rizky-chatbot", handleOpenEvent);
    return () => window.removeEventListener("open-rizky-chatbot", handleOpenEvent);
  }, []);

  // Keep the initial greeting in sync when the visitor toggles language before chatting.
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length !== 1 || prev[0].role !== "ai") return prev;
      const isDefaultGreeting =
        prev[0].content === COPY.en.chatbot.greeting ||
        prev[0].content === COPY.id.chatbot.greeting ||
        prev[0].content.startsWith("Hi! I'm AI assistant");
      if (!isDefaultGreeting) return prev;
      return [{ role: "ai", content: t.chatbot.greeting }];
    });
  }, [t.chatbot.greeting]);

  useEffect(() => {
    if (!isMounted) return;
    saveHistory(messages);
  }, [messages, isMounted]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const clearHistory = () => {
    setMessages([{ role: "ai", content: t.chatbot.greeting }]);
    clearStoredHistory();
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [messages, isOpen]);

  const sendMessageText = useCallback(
    async (text: string) => {
      const userMessage = text.trim();
      if (!userMessage || isLoading) return;

      setInput("");
      setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
      setIsLoading(true);

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: userMessage, locale }),
          signal: AbortSignal.timeout(30_000),
        });

        const data = await response.json();

        if (data.response) {
          setMessages((prev) => [...prev, { role: "ai", content: data.response }]);
        } else {
          setMessages((prev) => [
            ...prev,
            { role: "ai", content: t.chatbot.fallbackError },
          ]);
        }
      } catch (error) {
        console.error("Chat error:", error);
        setMessages((prev) => [
          ...prev,
          { role: "ai", content: t.chatbot.networkError },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, locale, t.chatbot.fallbackError, t.chatbot.networkError]
  );

  const handleSend = () => {
    void sendMessageText(input);
  };

  if (!isMounted) return null;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Mobile backdrop */}
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 bg-background/70 sm:hidden"
              aria-hidden="true"
            />

            {/* Responsive Chat Sheet (bottom sheet on mobile, floating card on desktop) */}
            <m.div
              role="dialog"
              aria-label={t.chatbot.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-x-3 bottom-3 z-50 flex max-h-[82dvh] flex-col overflow-hidden rounded-2xl border border-border bg-secondary sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[520px] sm:max-h-[80dvh] sm:w-[400px]"
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-2 bg-primary px-4 py-3 text-primary-foreground">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary-foreground/20 bg-primary-foreground/10">
                    <BotMessageSquare className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold leading-tight">
                      {t.chatbot.title}
                    </h3>
                    <p className="truncate text-xs text-primary-foreground/85">
                      {t.chatbot.subtitle}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {messages.length > 1 && (
                    <button
                      type="button"
                      onClick={clearHistory}
                      aria-label={t.chatbot.clearAria}
                      title={t.chatbot.clearAria}
                      className="flex h-11 w-11 items-center justify-center rounded-lg transition-colors hover:bg-primary-foreground/15 active:scale-95"
                    >
                      <Trash2 className="h-[18px] w-[18px]" aria-hidden="true" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label={t.chatbot.closeAria}
                    className="flex h-11 w-11 items-center justify-center rounded-lg transition-colors hover:bg-primary-foreground/15 active:scale-95"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 space-y-4 overflow-y-auto bg-background p-4">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-xl px-4 py-3 text-sm ${
                        msg.role === "user"
                          ? "rounded-br-none bg-primary text-primary-foreground whitespace-pre-wrap"
                          : "rounded-bl-none border border-border bg-secondary text-foreground"
                      }`}
                    >
                      {msg.role === "user" ? (
                        msg.content
                      ) : (
                        <div className="space-y-3">
                          <ReactMarkdown
                            components={{
                              ul: ({ node: _node, ...props }: any) => (
                                <ul className="list-disc space-y-1 pl-4" {...props} />
                              ),
                              ol: ({ node: _node, ...props }: any) => (
                                <ol className="list-decimal space-y-1 pl-4" {...props} />
                              ),
                              li: ({ node: _node, ...props }: any) => (
                                <li className="leading-relaxed" {...props} />
                              ),
                              p: ({ node: _node, ...props }: any) => (
                                <p className="leading-relaxed" {...props} />
                              ),
                              strong: ({ node: _node, ...props }: any) => (
                                <strong className="font-semibold" {...props} />
                              ),
                            }}
                          >
                            {msg.content}
                          </ReactMarkdown>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {/* Recruiter starter prompts when conversation is fresh */}
                {messages.length === 1 && !isLoading && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {t.chatbot.starterPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendMessageText(prompt)}
                        className="min-h-11 rounded-lg border border-border bg-card px-3 py-2 text-left text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary active:scale-[0.98]"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                )}

                {isLoading && (
                  <div className="flex justify-start">
                    <div className="flex max-w-[80%] items-center gap-2 rounded-xl rounded-bl-none border border-border bg-secondary px-4 py-3 text-foreground">
                      <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" aria-hidden="true" />
                      <span className="text-xs text-muted-foreground">
                        {t.chatbot.thinking}
                      </span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area (16px font on mobile prevents iOS Safari zoom) */}
              <div className="flex items-center gap-2 border-t border-border bg-secondary p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder={t.chatbot.placeholder}
                  className="h-11 flex-1 rounded-xl border border-[color:var(--input-border)] bg-background px-3.5 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary sm:text-sm"
                />
                <button
                  type="button"
                  onClick={handleSend}
                  disabled={isLoading}
                  aria-label={t.chatbot.sendAria}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-colors hover:bg-primary/90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <SendHorizontal className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </m.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating Button — hidden while sheet is open; icon-only on mobile /demos/* */}
      {!isOpen && (
        <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
          <m.button
            type="button"
            onClick={() => setIsOpen(true)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-4 text-primary-foreground transition-colors hover:bg-primary/90 active:scale-95"
            aria-label={t.chatbot.openAria}
          >
            <MessageCircleQuestion className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span
              className={`whitespace-nowrap text-sm font-semibold ${
                isDemosRoute ? "hidden sm:inline" : "inline"
              }`}
            >
              {t.chatbot.fabLabel}
            </span>
          </m.button>
        </div>
      )}
    </>
  );
}
