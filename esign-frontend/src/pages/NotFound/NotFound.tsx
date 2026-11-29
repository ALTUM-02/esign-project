import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Logo } from "../../components/ui";
import { buttonStyles } from "../../components/ui/Button";

const NotFound = () => (
  <div className="bg-grid-dark flex min-h-screen flex-col items-center justify-center px-6 text-center">
    <Logo className="mb-12" />
    <p className="bg-linear-to-br from-brand-600 to-violet-600 bg-clip-text text-8xl font-extrabold tracking-tight text-transparent">
      404
    </p>
    <h1 className="mt-4 text-2xl font-bold text-slate-900">Page not found</h1>
    <p className="mt-2 max-w-sm text-slate-500">
      The page you're looking for doesn't exist or has been moved.
    </p>
    <Link to="/" className={buttonStyles("primary", "md", "mt-8")}>
      <ArrowLeft size={17} /> Back to home
    </Link>
  </div>
);

export default NotFound;
