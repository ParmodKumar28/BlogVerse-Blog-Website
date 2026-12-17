import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import AuthForm, { Field, PasswordField } from "../components/layout/AuthForm";
import { login, selectAuth } from "../store/authSlice";

const LoginPage = () => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const { user } = useSelector(selectAuth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  if (user) return <Navigate to={state?.from || "/"} replace />;

  const handleSubmit = async () => {
    setIsBusy(true);
    try {
      await dispatch(login({ email, password })).unwrap();
    } catch (error) {
      toast.error(error.message);
      setIsBusy(false);
    }
  };

  return (
    <AuthForm
      title="Welcome back"
      intro="Sign in to write and manage your stories."
      submitText="Sign in"
      isBusy={isBusy}
      onSubmit={handleSubmit}
      footer={
        <>
          New here? <Link to="/signup" state={state} className="font-semibold text-ink underline">Create an account</Link>
        </>
      }
    >
      <Field label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <PasswordField autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
    </AuthForm>
  );
};

export default LoginPage;
