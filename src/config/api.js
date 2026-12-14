const DEFAULT_API_URL = "https://chit-chat-ashen-three.vercel.app";

export const API_URL = (
  process.env.REACT_APP_API_URL || DEFAULT_API_URL
).replace(/\/+$/, "");
