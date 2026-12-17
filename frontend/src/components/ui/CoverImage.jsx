import { useState } from "react";

const TINTS = ["bg-mark", "bg-[#cfe3d4]", "bg-[#d9dcf5]", "bg-[#f4d5cc]"];

const CoverImage = ({ blog, className = "", folded = false }) => {
  const [failedSrc, setFailedSrc] = useState(null);
  const hasImage = blog.imageUrl && blog.imageUrl !== failedSrc;
  const seed = [...(blog.title || "")].reduce((sum, char) => sum + char.charCodeAt(0), 0);

  return (
    <div className={`arch relative overflow-hidden ${folded ? "fold" : ""} ${className}`}>
      {hasImage ? (
        <img
          src={blog.imageUrl}
          alt=""
          loading="lazy"
          onError={() => setFailedSrc(blog.imageUrl)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div aria-hidden="true" className={`absolute inset-0 flex items-center justify-center ${TINTS[seed % TINTS.length]}`}>
          <span className="font-display text-6xl font-extrabold text-ink">{(blog.title || "?").charAt(0)}</span>
        </div>
      )}
    </div>
  );
};

export default CoverImage;
