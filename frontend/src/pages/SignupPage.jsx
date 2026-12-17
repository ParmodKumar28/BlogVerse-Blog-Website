import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AuthForm, { Field, PasswordField } from "../components/layout/AuthForm";
import { register } from "../store/authSlice";

const SignupPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [isBusy, setIsBusy] = useState(false);

  const bind = (name) => ({
    value: form[name],
    onChange: (e) => setForm((current) => ({ ...current, [name]: e.target.value })),
  });

  const handleSubmit = async () => {
    setIsBusy(true);
    try {
      await dispatch(register(form)).unwrap();
      toast.success("Account created. Sign in to continue.");
      navigate("/login", { state });
    } catch (error) {
      toast.error(error.message);
      setIsBusy(false);
    }
  };

  return (
    <AuthForm
      title="Pull up a chair"
      intro="Create an account and publish your first story."
      submitText="Create account"
      isBusy={isBusy}
      onSubmit={handleSubmit}
      footer={
        <>
          Already have an account? <Link to="/login" state={state} className="font-semibold text-ink underline">Sign in</Link>
        </>
      }
    >
      <Field label="Username" autoComplete="username" minLength={2} maxLength={30} {...bind("username")} />
      <Field label="Email" type="email" autoComplete="email" {...bind("email")} />
      <PasswordField autoComplete="new-password" minLength={8} placeholder="At least 8 characters" {...bind("password")} />
    </AuthForm>
  );
};

export default SignupPage;
