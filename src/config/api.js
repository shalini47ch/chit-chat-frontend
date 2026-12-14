const DEFAULT_API_URL = "https://chit-chat-ashen-three.vercel.app";

const configuredApiUrl = (process.env.REACT_APP_API_URL || "").replace(/\/+$/, "");
const pointsToFrontend =
  typeof window !== "undefined" &&
  (configuredApiUrl.startsWith("/") ||
    configuredApiUrl === window.location.origin ||
    configuredApiUrl.startsWith(`${window.location.origin}/`));

export const API_URL =
  configuredApiUrl && !pointsToFrontend ? configuredApiUrl : DEFAULT_API_URL;
