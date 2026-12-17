import { BRAND } from "../../config";

export const LogoMark = ({ className = "h-7 w-7" }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <path d="M3 3h17l9 9v17H3z" fill="#17181c" />
    <path d="M20 3l9 9h-9z" fill="#ffd84d" />
    <path d="M9 17h14M9 23h9" stroke="#fbfaf7" strokeWidth="2.5" />
  </svg>
);

const Logo = () => (
  <span className="flex items-center gap-2">
    <LogoMark />
    <span className="font-display text-2xl font-extrabold tracking-tight">{BRAND.name}</span>
  </span>
);

export default Logo;
