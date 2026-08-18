import {type  FormEvent, useState } from "react";

type ChatInputProps = {
  onSubmit: (query: string) => void | Promise<void>;
  disabled?: boolean;
};

export function ChatInput({ onSubmit, disabled = false }: ChatInputProps) {
  const [query, setQuery] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmed = query.trim();

    if (!trimmed || disabled) return;

    onSubmit(trimmed);
    setQuery("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-end gap-3">
      <textarea
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Ask about your crops, pests, soil, weather..."
        disabled={disabled}
        rows={1}
        className="
          min-h-[48px]
          flex-1
          resize-none
          rounded-xl
          border
          border-gray-200
          bg-gray-50
          px-4
          py-3
          text-sm
          outline-none
          transition
          focus:border-green-500
          focus:ring-2
          focus:ring-green-100
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();

            const trimmed = query.trim();

            if (!trimmed || disabled) return;

            onSubmit(trimmed);
            setQuery("");
          }
        }}
      />

      <button
        type="submit"
        disabled={!query.trim() || disabled}
        className="
          h-12
          w-12
          shrink-0
          rounded-xl
          bg-green-600
          text-white
          transition
          hover:bg-green-700
          disabled:cursor-not-allowed
          disabled:opacity-40
        "
      >
        ➤
      </button>
    </form>
  );
}
