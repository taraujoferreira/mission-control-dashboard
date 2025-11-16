// src/types/rocket.ts
export interface Rocket {
  id: string;
  name: string;
  description: string;
  active: boolean;
  country: string;
  first_flight: string;
  flickr_images: string[];

  stages?: number;
  boosters?: number;
  cost_per_launch?: number;
  success_rate_pct?: number;

  height?: {
    meters?: number | null;
  };

  diameter?: {
    meters?: number | null;
  };

  mass?: {
    kg?: number | null;
  };

  wikipedia?: string;
}
