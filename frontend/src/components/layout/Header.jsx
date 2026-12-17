import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { logout, selectAuth } from "../../store/authSlice";
import Avatar from "../ui/Avatar";
import Logo from "./Logo";

const navClass = ({ isActive }) =>
  `text-sm font-medium hover:text-ink ${isActive ? "text-ink underline decoration-mark decoration-4 underline-offset-4" : "text-muted"}`;

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isReady } = useSelector(selectAuth);

  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap();
      navigate("/");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-ink bg-paper">
      <div className="page flex h-16 items-center justify-between gap-3">
        <Link to="/" aria-label="Home">
          <Logo />
        </Link>

        <nav className="flex items-center gap-3 sm:gap-6">
          <NavLink to="/posts/new" className={navClass}>
            Write
          </NavLink>
          {isReady && !user && (
            <>
              <NavLink to="/login" className={navClass}>
                Sign in
              </NavLink>
              <Link to="/signup" className="btn-primary hidden sm:inline-flex">
                Join
              </Link>
            </>
          )}
          {user && (
            <>
              <button type="button" onClick={handleLogout} className="text-sm text-muted hover:text-danger">
                Sign out
              </button>
              <Link to="/profile" aria-label="Your profile">
                <Avatar user={user} />
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
