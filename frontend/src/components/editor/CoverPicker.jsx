import { COVER_PRESETS } from "../../lib/covers";

const CoverPicker = ({ category, value, onChange }) => (
  <fieldset className="space-y-3">
    <legend className="label">Cover image (optional)</legend>
    <div className="grid grid-cols-4 gap-2">
      <button
        type="button"
        onClick={() => onChange("")}
        aria-pressed={!value}
        className={`aspect-[4/3] border text-xs ${value ? "border-line" : "border-ink bg-mark font-semibold"}`}
      >
        No image
      </button>
      {COVER_PRESETS[category].map(({ label, url }) => (
        <button
          key={url}
          type="button"
          onClick={() => onChange(url)}
          aria-pressed={value === url}
          className={`aspect-[4/3] overflow-hidden ${value === url ? "ring-4 ring-ink" : "opacity-80 hover:opacity-100"}`}
        >
          <img src={url} alt={label} className="h-full w-full object-cover" />
        </button>
      ))}
    </div>
    <input
      type="url"
      value={value.startsWith("data:") ? "" : value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Or paste an image address (https://…)"
      aria-label="Cover image address"
      className="field"
    />
  </fieldset>
);

export default CoverPicker;
