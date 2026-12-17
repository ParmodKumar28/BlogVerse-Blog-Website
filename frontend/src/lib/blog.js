export const CATEGORIES = ["Tech", "Design", "AI", "Tutorials", "Lifestyle", "General"];

export const authorName = (blog) => blog.user?.username || "Former writer";

export const isAuthor = (blog, user) => Boolean(user && blog.user?._id === user._id);

export const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    : "";

export const countWords = (html) => {
  const text = new DOMParser().parseFromString(
    html.replace(/<\/?(p|div|br|li|h[1-6]|blockquote|pre|figure|figcaption)\b[^>]*>/gi, " $&"),
    "text/html",
  ).body.textContent;
  return text.split(/\s+/).filter(Boolean).length;
};

export const readingTime = (words) => `${Math.max(1, Math.ceil(words / 200))} min read`;
