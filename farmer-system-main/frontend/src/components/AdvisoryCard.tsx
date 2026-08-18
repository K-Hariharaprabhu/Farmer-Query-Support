import ReactMarkdown from "react-markdown";
import { CheckCircle2, RotateCcw } from "lucide-react";

type AdvisoryCardProps = {
  query: string;
  category: string;
  confidence: number;
  advisory: string;
  onNewQuestion?: () => void;
};

export function AdvisoryCard({
  query,
  category,
  confidence,
  advisory,
  onNewQuestion,
}: AdvisoryCardProps) {
  const confidencePercent = Math.round(confidence * 100);

  const formattedCategory = category
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Header */}

      <div className="border-b border-slate-100 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-green-100 px-3 py-1.5 text-xs font-semibold text-green-700">
              {formattedCategory}
            </span>

            <span className="flex items-center gap-1.5 text-xs text-slate-500">
              <CheckCircle2 size={14} className="text-green-600" />
              {confidencePercent}% confidence
            </span>
          </div>

          {onNewQuestion && (
            <button
              type="button"
              onClick={onNewQuestion}
              className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-green-700"
            >
              <RotateCcw size={14} />
              New question
            </button>
          )}
        </div>

        <h2 className="mt-4 text-xl font-bold text-slate-900">
          Agricultural Advisory
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">{query}</p>
      </div>

      {/* AI Response */}

      <div className="p-6 md:p-8">
        <div className="prose prose-slate max-w-none prose-headings:font-semibold prose-headings:text-slate-900 prose-h3:mt-7 prose-h3:text-lg prose-p:leading-7 prose-li:leading-7 prose-li:marker:text-green-600">
          <ReactMarkdown>{advisory}</ReactMarkdown>
        </div>
      </div>
    </article>
  );
}
