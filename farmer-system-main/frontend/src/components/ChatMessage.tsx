import ReactMarkdown from "react-markdown";

type Props = {
  role: "user" | "assistant";
  content: string;
  category?: string;
  confidence?: number;
};

export function ChatMessage({ role, content, category, confidence }: Props) {
  const isUser = role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[80%] rounded-2xl rounded-br-md bg-green-600 px-5 py-3 text-white">
          <p className="whitespace-pre-wrap text-sm leading-6">{content}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3">
      {/* AI avatar */}
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100">
        🌱
      </div>

      <div className="w-full max-w-[90%] rounded-2xl rounded-tl-md border bg-white p-5 shadow-sm">
        {/* Classification */}
        {(category || confidence !== undefined) && (
          <div className="mb-5 flex flex-wrap gap-2">
            {category && (
              <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                {category.replaceAll("_", " ")}
              </span>
            )}

            {confidence !== undefined && (
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
                {Math.round(confidence * 100)}% confidence
              </span>
            )}
          </div>
        )}

        {/* Markdown */}
        <div className="text-[15px] leading-7 text-gray-700">
          <ReactMarkdown
            components={{
              h1: ({ children }) => (
                <h1 className="mb-4 mt-2 text-2xl font-bold text-gray-900">
                  {children}
                </h1>
              ),

              h2: ({ children }) => (
                <h2 className="mb-3 mt-6 text-xl font-bold text-gray-900">
                  {children}
                </h2>
              ),

              h3: ({ children }) => (
                <h3 className="mb-2 mt-5 text-lg font-semibold text-gray-900">
                  {children}
                </h3>
              ),

              p: ({ children }) => <p className="mb-4 leading-7">{children}</p>,

              ul: ({ children }) => (
                <ul className="mb-4 ml-5 list-disc space-y-2">{children}</ul>
              ),

              ol: ({ children }) => (
                <ol className="mb-4 ml-5 list-decimal space-y-2">{children}</ol>
              ),

              li: ({ children }) => (
                <li className="pl-1 leading-7">{children}</li>
              ),

              strong: ({ children }) => (
                <strong className="font-semibold text-gray-900">
                  {children}
                </strong>
              ),

              em: ({ children }) => (
                <em className="italic text-gray-600">{children}</em>
              ),

              blockquote: ({ children }) => (
                <blockquote className="my-4 border-l-4 border-green-500 bg-green-50 px-4 py-3 text-gray-700">
                  {children}
                </blockquote>
              ),

              code: ({ children }) => (
                <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm text-green-700">
                  {children}
                </code>
              ),

              hr: () => <hr className="my-6 border-gray-200" />,
            }}
          >
            {content}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
