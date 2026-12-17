import { useState } from "react";
import { ASSET_URL } from "../../config";

const Avatar = ({ user, className = "h-8 w-8 text-sm" }) => {
  const [failedSrc, setFailedSrc] = useState(null);
  const src = user?.profileImage ? `${ASSET_URL}${user.profileImage}` : null;
  const base = `${className} shrink-0 rounded-full`;

  if (src && src !== failedSrc) {
    return <img src={src} alt="" onError={() => setFailedSrc(src)} className={`${base} object-cover`} />;
  }
  return (
    <span className={`${base} flex items-center justify-center bg-ink font-display font-bold text-paper`}>
      {(user?.username || "?").charAt(0).toUpperCase()}
    </span>
  );
};

export default Avatar;
