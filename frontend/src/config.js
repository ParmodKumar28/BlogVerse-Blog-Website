export const BRAND = {
  name: "BlogVerse",
  tagline: "Writing worth folding the corner for.",
};

const rawApiUrl = (process.env.REACT_APP_API_BASE_URL || "http://localhost:8000/api").replace(/\/+$/, "");

// A deploy variable without the /api suffix makes every request return 404.
export const API_URL = rawApiUrl.endsWith("/api") ? rawApiUrl : `${rawApiUrl}/api`;
export const ASSET_URL = API_URL.replace(/\/api$/, "");
