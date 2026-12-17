import { useEffect, useRef, useState } from "react";
import { escapeHtml, exec, findAncestor, getSelectionRange, restoreSelection } from "./dom";
import EditorToolbar from "./EditorToolbar";
import InsertPanel from "./InsertPanel";

const INLINE_STATES = ["bold", "italic", "underline", "strikeThrough", "insertUnorderedList", "insertOrderedList"];
const BLOCK_TAGS = ["h2", "h3", "blockquote", "pre"];

const withProtocol = (url) => (/^(https?:|mailto:)/i.test(url) ? url : `https://${url}`);

const RichTextEditor = ({ initialValue, onChange }) => {
  const editorRef = useRef(null);
  const rangeRef = useRef(null);
  const [active, setActive] = useState({});
  const [panel, setPanel] = useState(null);
  const [isEmpty, setIsEmpty] = useState(!initialValue);
  // React must never rewrite the canvas while someone is typing in it.
  const [initialHtml] = useState(() => ({ __html: initialValue }));

  const syncToolbar = () => {
    const editor = editorRef.current;
    const block = findAncestor(editor, BLOCK_TAGS)?.nodeName.toLowerCase();
    setActive({
      ...Object.fromEntries(INLINE_STATES.map((command) => [command, document.queryCommandState(command)])),
      ...(block && { [block]: true }),
      code: block !== "pre" && Boolean(findAncestor(editor, ["code"])),
      link: Boolean(findAncestor(editor, ["a"])),
    });
  };

  const handleInput = () => {
    const editor = editorRef.current;
    if (editor.firstChild?.nodeType === Node.TEXT_NODE) exec("formatBlock", "<p>");
    const empty = !editor.textContent.trim() && !editor.querySelector("img, hr, ul, ol");
    setIsEmpty(empty);
    onChange(empty ? "" : editor.innerHTML);
    syncToolbar();
  };

  useEffect(() => {
    exec("defaultParagraphSeparator", "p");
  }, []);

  const toggleCode = () => {
    const code = findAncestor(editorRef.current, ["code"]);
    if (code) {
      code.replaceWith(...code.childNodes);
    } else {
      const text = window.getSelection().toString() || "code";
      exec("insertHTML", `<code>${escapeHtml(text)}</code>`);
    }
  };

  const openPanel = (type) => {
    rangeRef.current = getSelectionRange(editorRef.current);
    const link = type === "link" ? findAncestor(editorRef.current, ["a"]) : null;
    const selected = type === "link" ? rangeRef.current?.toString() : "";
    setPanel({
      type,
      link,
      initial: { url: link?.getAttribute("href") || "", text: link?.textContent || selected || "" },
    });
  };

  const handleAction = (id) => {
    if (id === "link" || id === "image") return openPanel(id);

    // Re-applying a live selection would discard pending styles such as "bold off".
    if (!getSelectionRange(editorRef.current)) restoreSelection(editorRef.current, null);
    if (BLOCK_TAGS.includes(id)) {
      exec("formatBlock", findAncestor(editorRef.current, [id]) ? "<p>" : `<${id}>`);
    } else if (id === "code") {
      toggleCode();
    } else {
      exec(id);
      if (id === "removeFormat") exec("formatBlock", "<p>");
    }
    handleInput();
  };

  const insert = ({ url, text }) => {
    const { type, link } = panel;
    restoreSelection(editorRef.current, rangeRef.current);

    if (type === "image") {
      const caption = text ? `<figcaption>${escapeHtml(text)}</figcaption>` : "";
      exec("insertHTML", `<figure><img src="${escapeHtml(url)}" alt="${escapeHtml(text)}">${caption}</figure><p><br></p>`);
    } else if (link) {
      link.setAttribute("href", withProtocol(url));
      if (text) link.textContent = text;
    } else {
      const href = escapeHtml(withProtocol(url));
      exec("insertHTML", `<a href="${href}">${escapeHtml(text || url)}</a>`);
    }

    setPanel(null);
    handleInput();
  };

  const removeLink = () => {
    panel.link.replaceWith(...panel.link.childNodes);
    setPanel(null);
    handleInput();
  };

  return (
    <div className="border border-ink bg-white">
      <EditorToolbar active={active} onAction={handleAction} />
      {panel && (
        <InsertPanel
          key={panel.type}
          type={panel.type}
          initial={panel.initial}
          canRemove={Boolean(panel.link)}
          onSubmit={insert}
          onRemove={removeLink}
          onClose={() => setPanel(null)}
        />
      )}
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        aria-label="Article content"
        data-empty={isEmpty}
        data-placeholder="Start with the sentence you most want to say."
        onInput={handleInput}
        onKeyUp={syncToolbar}
        onMouseUp={syncToolbar}
        dangerouslySetInnerHTML={initialHtml}
        className="article editor-canvas min-h-[380px] p-5 outline-none sm:p-8"
      />
    </div>
  );
};

export default RichTextEditor;
