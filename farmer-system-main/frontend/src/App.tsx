import { useState } from "react";
import { getAdvisory } from "./lib/api";
import { ChatInput } from "./components/ChatInput";
import { ChatMessage } from "./components/ChatMessage";
import { SuggestionCards } from "./components/SuggestionCards";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  category?: string;
  confidence?: number;
};

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  async function askAdvisor(query: string) {
    if (!query.trim() || loading) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: query.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const response = await getAdvisory({
        query: query.trim(),
      });

      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: response.data.advisory,
        category: response.data.category,
        confidence: response.data.confidence,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Failed to get advisory:", error);

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: "Sorry, I couldn't process your request. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function resetChat() {
    if (loading) return;

    setMessages([]);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col">
        {/* Header */}
        <header className="sticky top-0 z-10 border-b bg-white/95 px-6 py-4 backdrop-blur">
          <div className="flex items-center gap-3">
            {/* Back button */}
            {messages.length > 0 && (
              <button
                onClick={resetChat}
                disabled={loading}
                className="
                  flex
                  h-9
                  w-9
                  shrink-0
                  items-center
                  justify-center
                  rounded-lg
                  border
                  border-gray-200
                  text-gray-600
                  transition
                  hover:bg-gray-100
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
                title="Back"
                aria-label="Back"
              >
                ←
              </button>
            )}

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-xl">
              🌱
            </div>

            <div>
              <h1 className="text-lg font-bold text-gray-900">
                Farmer AI Advisor
              </h1>

              <p className="text-xs text-gray-500">
                AI-powered agricultural assistance
              </p>
            </div>
          </div>
        </header>

        {/* Chat */}
        <main className="flex-1 overflow-y-auto px-4 py-8 sm:px-6">
          {messages.length === 0 ? (
            <div className="mx-auto max-w-3xl">
              <div className="mb-10 text-center">
                <div className="mb-4 text-5xl">🌾</div>

                <h2 className="text-3xl font-bold text-gray-900">
                  How can I help your farm?
                </h2>

                <p className="mx-auto mt-3 max-w-xl text-gray-500">
                  Ask about crop diseases, pests, weather, soil conditions, or
                  farming practices.
                </p>
              </div>

              <SuggestionCards onSelect={askAdvisor} />
            </div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-6">
              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  role={message.role}
                  content={message.content}
                  category={message.category}
                  confidence={message.confidence}
                />
              ))}

              {loading && (
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100">
                    🌱
                  </div>

                  <div className="rounded-2xl border bg-white px-5 py-4 shadow-sm">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        <span className="h-2 w-2 animate-bounce rounded-full bg-green-500" />
                        <span className="h-2 w-2 animate-bounce rounded-full bg-green-500 [animation-delay:150ms]" />
                        <span className="h-2 w-2 animate-bounce rounded-full bg-green-500 [animation-delay:300ms]" />
                      </div>

                      <span className="text-sm text-gray-500">
                        Analyzing your question...
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </main>

        {/* Input */}
        <div className="sticky bottom-0 border-t bg-white p-4">
          <div className="mx-auto max-w-3xl">
            <ChatInput onSubmit={askAdvisor} disabled={loading} />

            <p className="mt-2 text-center text-xs text-gray-400">
              AI-generated advice may not replace professional agricultural
              guidance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
