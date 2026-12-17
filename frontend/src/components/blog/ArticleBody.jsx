import DOMPurify from "dompurify";

const escapeHtml = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Older articles were saved as plain text rather than HTML.
const toHtml = (content) =>
  /<[a-z][\s\S]*>/i.test(content)
    ? content
    : content
        .split(/\n{2,}/)
        .map((block) => `<p>${escapeHtml(block).replace(/\n/g, "<br>")}</p>`)
        .join("");

const ArticleBody = ({ content }) => (
  <div
    className="article"
    dangerouslySetInnerHTML={{
      __html: DOMPurify.sanitize(toHtml(content), { ADD_ATTR: ["target"], FORBID_ATTR: ["style", "class"] }),
    }}
  />
);

export default ArticleBody;
