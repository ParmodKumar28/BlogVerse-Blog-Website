import {
  Bold, Code, Heading2, Heading3, Image, Italic, Link, List, ListOrdered,
  Minus, Quote, Redo, RemoveFormatting, Strikethrough, Terminal, Underline, Undo,
} from "lucide-react";

const TOOLS = [
  [
    { id: "undo", label: "Undo", icon: Undo },
    { id: "redo", label: "Redo", icon: Redo },
  ],
  [
    { id: "bold", label: "Bold", icon: Bold },
    { id: "italic", label: "Italic", icon: Italic },
    { id: "underline", label: "Underline", icon: Underline },
    { id: "strikeThrough", label: "Strikethrough", icon: Strikethrough },
    { id: "code", label: "Inline code", icon: Code },
  ],
  [
    { id: "h2", label: "Heading", icon: Heading2 },
    { id: "h3", label: "Subheading", icon: Heading3 },
    { id: "blockquote", label: "Quote", icon: Quote },
    { id: "pre", label: "Code block", icon: Terminal },
  ],
  [
    { id: "insertUnorderedList", label: "Bulleted list", icon: List },
    { id: "insertOrderedList", label: "Numbered list", icon: ListOrdered },
    { id: "insertHorizontalRule", label: "Divider", icon: Minus },
  ],
  [
    { id: "link", label: "Link", icon: Link },
    { id: "image", label: "Image", icon: Image },
    { id: "removeFormat", label: "Clear formatting", icon: RemoveFormatting },
  ],
];

const EditorToolbar = ({ active, onAction }) => (
  <div className="flex flex-wrap items-center gap-y-1 border-b border-line bg-white p-2">
    {TOOLS.map((group, index) => (
      <div key={index} className="flex border-r border-line px-1 last:border-r-0">
        {group.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            title={label}
            aria-label={label}
            aria-pressed={Boolean(active[id])}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => onAction(id)}
            className={`p-1.5 ${active[id] ? "bg-ink text-paper" : "hover:bg-mark"}`}
          >
            <Icon className="h-4 w-4" />
          </button>
        ))}
      </div>
    ))}
  </div>
);

export default EditorToolbar;
