import sanitizeHtml from "sanitize-html";

const richTextOptions = {
  allowedTags: [
    "h1", "h2", "h3", "h4", "h5", "h6", "p", "br", "hr", "div", "span",
    "strong", "b", "em", "i", "u", "s", "strike", "sub", "sup",
    "blockquote", "pre", "code", "ul", "ol", "li", "a", "img", "figure", "figcaption",
  ],
  allowedAttributes: {
    a: ["href", "target", "rel"],
    img: ["src", "alt", "title", "width", "height", "loading"],
  },
  allowedSchemes: ["http", "https", "mailto"],
  transformTags: {
    a: sanitizeHtml.simpleTransform("a", { target: "_blank", rel: "noopener noreferrer" }),
  },
};

export const sanitizeRichText = (html) => sanitizeHtml(html || "", richTextOptions);

const decodeEntities = (text) =>
  text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");

// Plain-text fields are escaped by React on render, so they are stored unescaped.
export const stripHtml = (text) =>
  decodeEntities(sanitizeHtml(text || "", { allowedTags: [], allowedAttributes: {} })).trim();

export const toPlainText = (html) =>
  stripHtml((html || "").replace(/<\/?(p|div|br|li|h[1-6]|blockquote|pre|figure|figcaption)\b[^>]*>/gi, " $&"))
    .replace(/&nbsp;|\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
