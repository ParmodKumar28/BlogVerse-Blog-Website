import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { selectAuth } from "../../store/authSlice";
import { PageSkeleton } from "../ui/Skeleton";

const ProtectedRoute = () => {
  const { user, isReady } = useSelector(selectAuth);
  const location = useLocation();

  if (!isReady) return <PageSkeleton />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return <Outlet />;
};

export default ProtectedRoute;
