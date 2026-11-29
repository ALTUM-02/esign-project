import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertCircle, ArrowRight, Check, Lock, Mail, User } from "lucide-react";
import toast from "react-hot-toast";

import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { useAuth } from "../../context/AuthContext";
import { registerUser } from "../../services/authService";
import { apiErrorMessage, apiFieldErrors } from "../../services/api";
import { cn } from "../../lib/format";

type FormData = {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const passwordRules = [
  { label: "8+ characters", test: (p: string) => p.length >= 8 },
  { label: "A number", test: (p: string) => /\d/.test(p) },
  { label: "Upper & lower case", test: (p: string) => /[a-z]/.test(p) && /[A-Z]/.test(p) },
  { label: "A symbol", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];

const strengthLabels = ["Too weak", "Weak", "Fair", "Good", "Strong"];
const strengthColors = ["bg-slate-200", "bg-rose-500", "bg-amber-500", "bg-lime-500", "bg-emerald-500"];

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState<FormData>({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  const strength = useMemo(
    () => passwordRules.filter((rule) => rule.test(formData.password)).length,
    [formData.password]
  );

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError("");

    const clientErrors: Record<string, string> = {};
    if (formData.password.length < 8) {
      clientErrors.password = "Password must be at least 8 characters";
    }
    if (formData.password !== formData.confirmPassword) {
      clientErrors.confirmPassword = "Passwords do not match";
    }
    if (Object.keys(clientErrors).length) {
      setErrors(clientErrors);
      return;
    }

    setLoading(true);

    try {
      const username = formData.username.trim();
      const email = formData.email.trim();
      const data = await registerUser(username, email, formData.password);

      await login(data, data.user ?? { username, email });

      toast.success("Account created — welcome to eSign!");
      navigate("/dashboard", { replace: true });
    } catch (err) {
      const fieldErrors = apiFieldErrors(err);
      const known = ["username", "email", "password"];

      if (Object.keys(fieldErrors).some((key) => known.includes(key))) {
        setErrors(fieldErrors);
      } else {
        setFormError(apiErrorMessage(err, "Registration failed. Please try again."));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Create your account</h1>
        <p className="mt-2 text-slate-500">Start signing documents in under a minute.</p>
      </div>

      {formError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          {formError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <Input
          label="Username"
          name="username"
          autoComplete="username"
          placeholder="jane_doe"
          icon={<User />}
          value={formData.username}
          onChange={handleChange}
          error={errors.username}
          required
          autoFocus
        />

        <Input
          label="Email address"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          icon={<Mail />}
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          required
        />

        <div className="space-y-2.5">
          <Input
            label="Password"
            type="password"
            name="password"
            autoComplete="new-password"
            placeholder="Create a strong password"
            icon={<Lock />}
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            required
          />

          {formData.password && (
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="flex flex-1 gap-1.5">
                  {[1, 2, 3, 4].map((step) => (
                    <div
                      key={step}
                      className={cn(
                        "h-1.5 flex-1 rounded-full transition-colors duration-300",
                        strength >= step ? strengthColors[strength] : "bg-slate-200"
                      )}
                    />
                  ))}
                </div>
                <span className="w-14 text-right text-xs font-medium text-slate-500">
                  {strengthLabels[strength]}
                </span>
              </div>

              <ul className="grid grid-cols-2 gap-x-3 gap-y-1">
                {passwordRules.map((rule) => {
                  const ok = rule.test(formData.password);
                  return (
                    <li
                      key={rule.label}
                      className={cn(
                        "flex items-center gap-1.5 text-xs transition-colors",
                        ok ? "text-emerald-600" : "text-slate-400"
                      )}
                    >
                      <Check size={13} strokeWidth={3} className={ok ? "opacity-100" : "opacity-40"} />
                      {rule.label}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        <Input
          label="Confirm password"
          type="password"
          name="confirmPassword"
          autoComplete="new-password"
          placeholder="Repeat your password"
          icon={<Lock />}
          value={formData.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          required
        />

        <Button type="submit" size="lg" fullWidth loading={loading}>
          {loading ? "Creating account…" : "Create account"}
          {!loading && <ArrowRight size={18} />}
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-brand-600 hover:text-brand-700">
          Sign in
        </Link>
      </p>
    </>
  );
};

export default Register;
