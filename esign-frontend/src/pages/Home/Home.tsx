import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  Lock,
  MousePointerClick,
  PenTool,
  Smartphone,
  UploadCloud,
  Zap,
} from "lucide-react";

import { buttonStyles } from "../../components/ui/Button";
import { useAuth } from "../../context/AuthContext";

const features = [
  {
    icon: PenTool,
    title: "Draw or type your signature",
    text: "Create a natural-looking signature with your mouse, finger or stylus — or pick a handwriting font.",
  },
  {
    icon: UploadCloud,
    title: "Drag & drop uploads",
    text: "Drop any PDF into eSign and it's ready to review and sign in seconds.",
  },
  {
    icon: FileText,
    title: "Built-in PDF viewer",
    text: "Read every page in the browser with zoom — no downloads or extra software needed.",
  },
  {
    icon: Lock,
    title: "Private by default",
    text: "Token-based authentication means only you can see the documents you upload.",
  },
  {
    icon: Zap,
    title: "Live dashboard",
    text: "See what's pending, what's signed and your recent activity at a glance.",
  },
  {
    icon: Smartphone,
    title: "Works everywhere",
    text: "A responsive interface that feels just as good on your phone as on your desktop.",
  },
];

const steps = [
  { icon: UploadCloud, title: "Upload", text: "Add the PDF you need to sign." },
  { icon: MousePointerClick, title: "Sign", text: "Place your saved signature on it." },
  { icon: Download, title: "Download", text: "Keep or share the signed copy." },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
};

const Home = () => {
  const { isAuthenticated } = useAuth();
  const primaryCta = isAuthenticated ? "/dashboard" : "/register";

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
        <div className="absolute left-1/2 top-0 -z-0 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-linear-to-br from-brand-200/60 via-violet-200/40 to-transparent blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/70 px-4 py-1.5 text-sm font-medium text-brand-700 shadow-sm backdrop-blur"
          >
            <span className="size-2 animate-pulse rounded-full bg-emerald-500" />
            Fast, simple electronic signatures
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mx-auto mt-8 max-w-4xl text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl"
          >
            Sign documents{" "}
            <span className="bg-linear-to-r from-brand-600 via-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
              in seconds
            </span>
            , not days.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 sm:text-xl"
          >
            Upload a PDF, add your signature and download the signed copy — all from your browser.
            No printing, no scanning.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Link to={primaryCta} className={buttonStyles("primary", "lg", "shadow-glow")}>
              {isAuthenticated ? "Open dashboard" : "Start for free"}
              <ArrowRight size={18} />
            </Link>
            <a href="#how-it-works" className={buttonStyles("secondary", "lg")}>
              See how it works
            </a>
          </motion.div>

          {/* Product preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="relative mx-auto mt-20 max-w-5xl"
          >
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-2 shadow-2xl shadow-brand-900/10 backdrop-blur">
              <div className="flex items-center gap-1.5 px-3 py-2">
                <span className="size-3 rounded-full bg-rose-400" />
                <span className="size-3 rounded-full bg-amber-400" />
                <span className="size-3 rounded-full bg-emerald-400" />
              </div>

              <div className="grid gap-4 rounded-xl bg-slate-50 p-4 text-left sm:grid-cols-[180px_1fr] sm:p-6">
                <div className="hidden space-y-2 sm:block">
                  {["Dashboard", "Documents", "Upload", "Signature"].map((item, i) => (
                    <div
                      key={item}
                      className={`rounded-lg px-3 py-2 text-sm font-medium ${
                        i === 0 ? "bg-brand-50 text-brand-700" : "text-slate-500"
                      }`}
                    >
                      {item}
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Documents", value: "24", tone: "text-brand-600" },
                      { label: "Signed", value: "18", tone: "text-emerald-600" },
                      { label: "Pending", value: "6", tone: "text-amber-600" },
                    ].map((s) => (
                      <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-4">
                        <p className="text-xs text-slate-500">{s.label}</p>
                        <p className={`mt-1 text-2xl font-bold ${s.tone}`}>{s.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    {["Employment contract", "NDA – Q3 partners", "Lease agreement"].map((name, i) => (
                      <div
                        key={name}
                        className="flex items-center justify-between border-b border-slate-100 py-2.5 last:border-0"
                      >
                        <span className="flex items-center gap-3 text-sm font-medium text-slate-700">
                          <span className="grid size-8 place-items-center rounded-lg bg-rose-50 text-rose-500">
                            <FileText size={15} />
                          </span>
                          {name}
                        </span>
                        {i === 1 ? (
                          <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
                            Pending
                          </span>
                        ) : (
                          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                            Signed
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating signature card */}
            <motion.div
              initial={{ opacity: 0, x: 20, rotate: 4 }}
              animate={{ opacity: 1, x: 0, rotate: 4 }}
              transition={{ delay: 0.9 }}
              className="absolute -right-4 -bottom-8 hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-xl md:block"
            >
              <svg viewBox="0 0 160 50" className="h-12 w-40 text-brand-700" fill="none">
                <path
                  d="M4 38c14-4 18-28 30-28 9 0 2 26 14 26 9 0 10-18 20-18 8 0 6 14 16 14 10 0 16-12 28-12 8 0 14 6 26 4"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="[stroke-dasharray:400] [stroke-dashoffset:400] animate-[draw_2s_ease-out_1.1s_forwards]"
                />
              </svg>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                <CheckCircle2 size={14} /> Signed just now
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-20 bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Features</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Everything you need to get it signed
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              A focused toolset that removes the friction from signing paperwork.
            </p>
          </motion.div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                {...fadeUp}
                transition={{ delay: (i % 3) * 0.08 }}
                className="group rounded-2xl border border-slate-200/80 bg-white p-7 shadow-soft transition hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-linear-to-br from-brand-500 to-violet-600 text-white shadow-glow transition-transform group-hover:scale-110">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-20 py-24">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div {...fadeUp} className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">How it works</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Three steps. That's it.
            </h2>
          </motion.div>

          <div className="relative mt-16 grid gap-10 md:grid-cols-3">
            <div className="absolute left-[16%] right-[16%] top-8 hidden h-0.5 bg-linear-to-r from-brand-200 via-violet-200 to-brand-200 md:block" />
            {steps.map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                {...fadeUp}
                transition={{ delay: i * 0.12 }}
                className="relative text-center"
              >
                <span className="relative mx-auto grid size-16 place-items-center rounded-2xl border border-slate-200 bg-white text-brand-600 shadow-soft">
                  <Icon size={26} />
                  <span className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-6 text-lg font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-slate-600">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <motion.div
          {...fadeUp}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-linear-to-br from-brand-700 via-brand-600 to-violet-700 px-8 py-16 text-center text-white shadow-2xl sm:px-16"
        >
          <div className="bg-grid absolute inset-0" />
          <div className="absolute -right-20 -top-20 size-72 rounded-full bg-violet-400/30 blur-3xl" />
          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to ditch the printer?</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-brand-100">
              Create a free account and sign your first document in under a minute.
            </p>
            <Link
              to={primaryCta}
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 font-semibold text-brand-700 shadow-lg transition hover:bg-brand-50 active:scale-[0.98]"
            >
              {isAuthenticated ? "Go to dashboard" : "Create free account"}
              <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default Home;
