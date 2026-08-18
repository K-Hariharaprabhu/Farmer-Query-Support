export type Environment = {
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

export type AdvisoryData = {
  query: string;
  category: string;
  confidence: number;
  processed_query: string;
  advisory: string;
};

export type AdvisoryResponse = {
  success: boolean;
  data: AdvisoryData;
};
