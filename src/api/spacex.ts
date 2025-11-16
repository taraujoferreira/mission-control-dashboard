import { Launch } from "../types/launch";
import { Rocket } from "../types/rocket";

// ============================================================================
// =                                Types                                      =
// ============================================================================

export type StatusFilter = "all" | "success" | "failure" | "upcoming";

export interface LaunchQueryResponse {
  docs: Launch[];
  totalDocs: number;
  totalPages: number;
  page: number;
  hasNextPage: boolean;
}

// ============================================================================
// =                              API ENDPOINTS                                =
// ============================================================================

const LAUNCHES_API_URL = "https://api.spacexdata.com/v5/launches/query";
const ROCKETS_API_URL = "https://api.spacexdata.com/v4/rockets";

// ============================================================================
// =                        fetchLaunches (POST /query)                        =
// ============================================================================
// Fetches paginated launch data using the v5 SpaceX query endpoint.
// Supports:
//  - text search
//  - status filter (success, failure, upcoming)
//  - pagination (30 items/page)
//  - population of rocket & launchpad data
// ============================================================================

export async function fetchLaunches(
  page: number,
  search: string,
  status: StatusFilter
): Promise<LaunchQueryResponse> {
  const query: Record<string, any> = {};

  // ---------------------------- Search filter -------------------------------
  if (search) {
    query.name = { $regex: search, $options: "i" };
  }

  // ---------------------------- Status filter -------------------------------
  if (status === "success") query.success = true;
  else if (status === "failure") query.success = false;
  else if (status === "upcoming") query.upcoming = true;

  // ---------------------------- Query body ----------------------------------
  const body = {
    query,
    options: {
      page,
      limit: 30,              
      sort: { date_utc: "desc" },
      populate: [
        { path: "rocket", select: ["name", "flickr_images"] },
        { path: "launchpad", select: ["name", "region"] },
      ],
    },
  };

  // ---------------------------- Perform request -----------------------------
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

// ============================================================================
// =                                 fetchRockets                             =
// ============================================================================

export async function fetchRockets(search: string): Promise<Rocket[]> {
  const res = await fetch(ROCKETS_API_URL);

  if (!res.ok) {
    throw new Error("Failed to fetch rockets");
  }

  const data: Rocket[] = await res.json();

  // ---------------------------- Search filter -------------------------------
  const trimmed = search.trim().toLowerCase();
  if (!trimmed) return data;

  return data.filter((rocket) =>
    rocket.name.toLowerCase().includes(trimmed)
  );
}
