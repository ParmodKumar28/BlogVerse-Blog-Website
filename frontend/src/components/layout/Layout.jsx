import { Outlet, ScrollRestoration } from "react-router-dom";
import { BRAND } from "../../config";
import Header from "./Header";

const Layout = () => (
  <div className="flex min-h-dvh flex-col">
    <ScrollRestoration />
    <Header />
    <main className="flex-1">
      <Outlet />
    </main>
    <footer className="border-t border-ink">
      <div className="page flex flex-wrap justify-between gap-2 py-6 text-sm text-muted">
        <span>
          © {new Date().getFullYear()} {BRAND.name}
        </span>
        <span>{BRAND.tagline}</span>
      </div>
    </footer>
  </div>
);

export default Layout;
