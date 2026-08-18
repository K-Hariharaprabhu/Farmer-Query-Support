const API_URL = import.meta.env.VITE_AI_API_URL || "http://localhost:5000";

export type AdvisoryRequest = {
  query: string;

  environment?: {
    weather?: {
      temperature?: number;
      humidity?: number;
      rainfall?: number;
      condition?: string;
    };

    aqi?: {
      value?: number;
      category?: string;
    };
  };
};

export type AdvisoryResponse = {
  success: boolean;

  data: {
    query: string;
    category: string;
    confidence: number;
    processed_query: string;
    advisory: string;
  };
};

export async function getAdvisory(
  request: AdvisoryRequest,
): Promise<AdvisoryResponse> {
  const response = await fetch(`${API_URL}/api/v1/advisory`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const error = await response.text();

    throw new Error(error || "Failed to get agricultural advisory");
  }

  return response.json();
}
