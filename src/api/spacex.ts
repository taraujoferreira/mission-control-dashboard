// src/api/spacex.ts
import { Launch } from "../types/launch";
import { Rocket } from "../types/rocket";

export type StatusFilter = "all" | "success" | "failure" | "upcoming";

export interface LaunchQueryResponse {
  docs: Launch[];
  totalDocs: number;
  totalPages: number;
  page: number;
  hasNextPage: boolean;
}

const LAUNCHES_API_URL = "https://api.spacexdata.com/v5/launches/query";
const ROCKETS_API_URL = "https://api.spacexdata.com/v4/rockets";

export async function fetchLaunches(
  page: number,
  search: string,
  status: StatusFilter
): Promise<LaunchQueryResponse> {
  const query: any = {};

  if (search) {
    query.name = { $regex: search, $options: "i" };
  }

  if (status === "success") {
    query.success = true;
  } else if (status === "failure") {
    query.success = false;
  } else if (status === "upcoming") {
    query.upcoming = true;
  }

  const body = {
    query,
    options: {
      page,
      limit: 30, // máximo 30 launches por página, como pede o enunciado
      sort: { date_utc: "desc" },
      populate: [
        { path: "rocket", select: ["name", "flickr_images"] },
        { path: "launchpad", select: ["name", "region"] },
      ],
    },
  };

  const res = await fetch(LAUNCHES_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch launches");
  }

  return res.json();
}

/**
 * GET /v4/rockets
 * Busca todos os rockets e aplica filtro por nome no frontend.
 */
export async function fetchRockets(search: string): Promise<Rocket[]> {
  const res = await fetch(ROCKETS_API_URL);

  if (!res.ok) {
    throw new Error("Failed to fetch rockets");
  }

  const data: Rocket[] = await res.json();

  const trimmed = search.trim().toLowerCase();
  if (!trimmed) return data;

  return data.filter((rocket) =>
    rocket.name.toLowerCase().includes(trimmed)
  );
}
