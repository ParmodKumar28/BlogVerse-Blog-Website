import { useState } from "react";

const FIELDS = {
  link: {
    title: "Link",
    urlLabel: "Address",
    textLabel: "Text to show",
  },
  image: {
    title: "Image from a web address",
    urlLabel: "Image address",
    textLabel: "Caption (optional)",
  },
};

const InsertPanel = ({ type, initial, canRemove, onSubmit, onRemove, onClose }) => {
  const [url, setUrl] = useState(initial.url);
  const [text, setText] = useState(initial.text);
  const { title, urlLabel, textLabel } = FIELDS[type];

  // Not a <form>: the editor itself can sit inside one.
  const submit = () => url.trim() && onSubmit({ url: url.trim(), text: text.trim() });
  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      submit();
    }
    if (event.key === "Escape") onClose();
  };

  return (
    <div className="space-y-3 border-b border-line bg-mark/20 p-4" onKeyDown={handleKeyDown}>
      <p className="text-sm font-semibold">{title}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-xs text-muted">
          {urlLabel}
          <input autoFocus type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://" className="field mt-1" />
        </label>
        <label className="text-xs text-muted">
          {textLabel}
          <input type="text" value={text} onChange={(e) => setText(e.target.value)} className="field mt-1" />
        </label>
      </div>
      <div className="flex justify-end gap-3">
        {canRemove && (
          <button type="button" onClick={onRemove} className="mr-auto text-sm text-danger">
            Remove link
          </button>
        )}
        <button type="button" onClick={onClose} className="btn-secondary">
          Cancel
        </button>
        <button type="button" onClick={submit} disabled={!url.trim()} className="btn-primary">
          Insert
        </button>
      </div>
    </div>
  );
};

export default InsertPanel;
