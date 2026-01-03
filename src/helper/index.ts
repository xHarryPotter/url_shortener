export const toUrl = (url: any) => {
  if (!url || typeof url !== "string") return null;
  if (!url.startsWith("http://") && !url.startsWith("https://")) return null;
  try {
    return new URL(url).toString();
  } catch {
    return null;
  }
};

const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

export const randomAlias = (len = 6) => {
  let out = "";
  for (let i = 0; i < len; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
};