import { forwardRef, useId, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { AlertCircle, Eye, EyeOff } from "lucide-react";
import { cn } from "../../lib/format";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  icon?: ReactNode;
  error?: string;
  hint?: ReactNode;
};

const Input = forwardRef<HTMLInputElement, Props>(
  ({ label, icon, error, hint, type = "text", className, id, ...rest }, ref) => {
    const autoId = useId();
    const inputId = id ?? autoId;
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === "password";

    return (
      <div className="space-y-1.5">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-slate-700">
            {label}
          </label>
        )}

        <div className="relative">
          {icon && (
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 [&>svg]:size-[18px]">
              {icon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            type={isPassword && showPassword ? "text" : type}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${inputId}-error` : undefined}
            className={cn(
              "h-11 w-full rounded-xl border bg-white text-sm text-slate-900 placeholder:text-slate-400",
              "transition-all duration-200 outline-none",
              "focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15",
              error
                ? "border-rose-300 focus:border-rose-500 focus:ring-rose-500/15"
                : "border-slate-200 hover:border-slate-300",
              icon ? "pl-11" : "pl-4",
              isPassword ? "pr-11" : "pr-4",
              className
            )}
            {...rest}
          />

          {isPassword && (
            <button
              type="button"
              tabIndex={-1}
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-600"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          )}
        </div>

        {error ? (
          <p id={`${inputId}-error`} className="flex items-center gap-1.5 text-xs font-medium text-rose-600">
            <AlertCircle size={14} />
            {error}
          </p>
        ) : (
          hint && <div className="text-xs text-slate-500">{hint}</div>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
