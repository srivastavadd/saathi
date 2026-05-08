import { useState, useRef, useEffect } from "react";
import { Screen } from "@/components/primitives/Screen";
import { TabBar } from "@/components/nav/TabBar";
import { ChatBubble } from "@/components/content/ChatBubble";
import { ActionCard } from "@/components/content/ActionCard";
import { Mic, Send } from "@/components/icons";
import { askConversation, askMedicalDeferExample, askSuggestions } from "@/data/mock";
import type { ChatMessage } from "@/data/types";
import { cn } from "@/lib/cn";
import { motion } from "framer-motion";

export default function Ask() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollerRef.current?.scrollTo({
      top: scrollerRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  function sendMessage(text: string) {
    if (!text.trim()) return;
    const userMsg: ChatMessage = { id: `u${Date.now()}`, role: "user", body: text };
    setMessages((m) => [...m, userMsg]);
    setInput("");

    const isMedical = /fever|rash|vomit|diarr|breath|cough.*days/i.test(text);
    setTimeout(() => {
      if (isMedical) {
        setMessages((m) => [...m, askMedicalDeferExample[1]]);
      } else if (/sleep|nap/i.test(text)) {
        setMessages((m) => [...m, askConversation[1]]);
      } else {
        setMessages((m) => [
          ...m,
          {
            id: `a${Date.now()}`,
            role: "assistant",
            body: "I can help with sleep, feeding, vaccines, and milestones — and tell you when something's worth a call to your pediatrician. What are you noticing?",
          },
        ]);
      }
    }, 700);
  }

  const empty = messages.length === 0;

  return (
    <Screen background="cream-warm" withTabBar>
      <header className="px-7 pt-7 pb-2">
        <p className="text-eyebrow uppercase text-stone-quiet mb-2">A calm conversation</p>
        <h1 className="text-headline font-serif text-ink tracking-[-0.012em]">Ask</h1>
      </header>

      <div ref={scrollerRef} className="flex-1 px-7 overflow-y-auto pb-40">
        {empty && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="pt-3"
          >
            <p className="text-body-serif font-serif italic text-ink-soft leading-relaxed">
              About Aarav. Anything.
            </p>
            <p className="mt-9 text-eyebrow uppercase text-stone-quiet mb-3">
              Try one of these
            </p>
            <div className="space-y-3">
              {askSuggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className={cn(
                    "block w-full text-left px-5 py-4 rounded-md",
                    "bg-warm-white-elevated text-body text-ink-warm",
                    "shadow-xs shadow-ring-soft",
                    "transition-all duration-quick active:scale-[0.99] active:bg-sage-mist",
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
            <p className="mt-9 text-caption text-stone-quiet leading-relaxed">
              We'll always tell you when to call your pediatrician.
            </p>
          </motion.div>
        )}

        {!empty && (
          <div className="pt-4">
            {messages.map((m) => (
              <div key={m.id}>
                <ChatBubble role={m.role}>{m.body}</ChatBubble>
                {m.embeddedAction && (
                  <div className="mb-5 max-w-[92%]">
                    <ActionCard
                      label={m.embeddedAction.label}
                      subtitle={m.embeddedAction.subtitle}
                      emergency={m.emergency}
                      onClick={() =>
                        alert(`Demo: would dial ${m.embeddedAction?.label}`)
                      }
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Sticky input — sits above the floating tab bar */}
      <div
        className={cn(
          "fixed left-0 right-0 z-20 px-4",
          "bottom-[calc(72px+env(safe-area-inset-bottom)+8px)]",
        )}
      >
        <div
          className={cn(
            "mx-auto max-w-[440px]",
            "bg-warm-white-elevated/90 backdrop-blur-md",
            "rounded-md shadow-md shadow-ring",
            "flex items-center px-4 h-14",
          )}
        >
          <input
            type="text"
            placeholder="Ask anything about Aarav…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage(input);
            }}
            className="flex-1 bg-transparent outline-none text-body text-ink-warm placeholder-stone-quiet"
          />
          <button aria-label="Voice" className="text-sage-deep p-1.5 rounded-sm active:bg-sage-mist">
            <Mic className="w-5 h-5" />
          </button>
          {input.trim() && (
            <button
              aria-label="Send"
              onClick={() => sendMessage(input)}
              className="ml-1 text-sage p-1.5 rounded-sm active:bg-sage-mist"
            >
              <Send className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      <TabBar />
    </Screen>
  );
}
