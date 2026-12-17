import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export const Field = ({ label, ...props }) => (
  <label className="block">
    <span className="label">{label}</span>
    <input required className="field mt-1" {...props} />
  </label>
);

export const PasswordField = (props) => {
  const [isVisible, setIsVisible] = useState(false);
  const Icon = isVisible ? EyeOff : Eye;

  return (
    <div className="relative">
      <Field label="Password" type={isVisible ? "text" : "password"} {...props} />
      <button
        type="button"
        onClick={() => setIsVisible((value) => !value)}
        aria-label={isVisible ? "Hide password" : "Show password"}
        className="absolute bottom-2.5 right-3 text-muted"
      >
        <Icon className="h-4 w-4" />
      </button>
    </div>
  );
};

const AuthForm = ({ title, intro, submitText, isBusy, onSubmit, children, footer }) => (
  <div className="mx-auto max-w-sm px-4 py-16">
    <h1 className="font-display text-4xl font-extrabold tracking-tight">{title}</h1>
    <p className="mt-2 font-serif text-muted">{intro}</p>
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      className="mt-8 space-y-4"
    >
      {children}
      <button type="submit" disabled={isBusy} className="btn-primary w-full">
        {isBusy ? "One moment…" : submitText}
      </button>
    </form>
    <p className="mt-6 text-sm text-muted">{footer}</p>
  </div>
);

export default AuthForm;
