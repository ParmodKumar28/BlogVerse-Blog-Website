import { useEffect } from "react";
import { Provider } from "react-redux";
import { RouterProvider, createBrowserRouter, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Layout from "./components/layout/Layout";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import ArticlePage from "./pages/ArticlePage";
import EditorPage from "./pages/EditorPage";
import ErrorPage from "./pages/ErrorPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import ProfilePage from "./pages/ProfilePage";
import SignupPage from "./pages/SignupPage";
import store from "./store";
import { restoreSession } from "./store/authSlice";

// Remount the editor when moving between articles so no draft state carries over.
const Editor = () => <EditorPage key={useLocation().pathname} />;

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          { index: true, element: <HomePage /> },
          { path: "login", element: <LoginPage /> },
          { path: "signup", element: <SignupPage /> },
          { path: "posts/:id", element: <ArticlePage /> },
          {
            element: <ProtectedRoute />,
            children: [
              { path: "posts/new", element: <Editor /> },
              { path: "posts/:id/edit", element: <Editor /> },
              { path: "profile", element: <ProfilePage /> },
            ],
          },
          { path: "*", element: <NotFoundPage /> },
        ],
      },
    ],
  },
]);

const App = () => {
  useEffect(() => {
    store.dispatch(restoreSession());
  }, []);

  return (
    <Provider store={store}>
      <RouterProvider router={router} />
      <ToastContainer position="bottom-right" autoClose={3000} />
    </Provider>
  );
};

export default App;
