const DEFAULT_API_URL =
  "https://chit-chat-b3114a52a-shalini47chs-projects.vercel.app";

export const API_URL = (
  process.env.REACT_APP_API_URL || DEFAULT_API_URL
).replace(/\/+$/, "");
