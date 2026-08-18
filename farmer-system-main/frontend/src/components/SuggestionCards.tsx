import { Bug, CloudSun, Droplets, Sprout } from "lucide-react";

type Suggestion = {
  label: string;
  description: string;
  query: string;
  icon: React.ElementType;
};

type SuggestionCardsProps = {
  onSelect: (query: string) => void;
};

const suggestions: Suggestion[] = [
  {
    label: "Crop Disease",
    description: "Identify crop diseases",
    query:
      "My tomato leaves are turning yellow and there are small insects underneath",
    icon: Bug,
  },
  {
    label: "Irrigation",
    description: "Get watering advice",
    query: "How much water does my tomato crop need?",
    icon: Droplets,
  },
  {
    label: "Weather",
    description: "Weather-based advice",
    query: "Should I irrigate my crop today?",
    icon: CloudSun,
  },
  {
    label: "Crop Advice",
    description: "Choose the right crop",
    query: "Which crop is suitable for this season?",
    icon: Sprout,
  },
];

export function SuggestionCards({ onSelect }: SuggestionCardsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {suggestions.map((suggestion) => {
        const Icon = suggestion.icon;

        return (
          <button
            key={suggestion.label}
            type="button"
            onClick={() => onSelect(suggestion.query)}
            className="group rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-green-300 hover:shadow-md"
          >
            <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl bg-green-50 text-green-600 transition group-hover:bg-green-100">
              <Icon size={18} />
            </div>

            <p className="text-sm font-semibold text-slate-900">
              {suggestion.label}
            </p>

            <p className="mt-1 text-xs text-slate-500">
              {suggestion.description}
            </p>
          </button>
        );
      })}
    </div>
  );
}
