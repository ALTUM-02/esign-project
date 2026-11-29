import { Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, Lock, Zap } from "lucide-react";
import { Logo } from "../components/ui";

const highlights = [
  { icon: Zap, text: "Sign PDFs in seconds, right in your browser" },
  { icon: Lock, text: "Secure, token-based authentication" },
  { icon: CheckCircle2, text: "Track every document from upload to signed" },
];

const AuthLayout = () => (
  <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
    {/* Brand panel */}
    <aside className="relative hidden overflow-hidden bg-linear-to-br from-brand-700 via-brand-600 to-violet-700 p-12 text-white lg:flex lg:flex-col">
      <div className="bg-grid absolute inset-0" />
      <div className="absolute -top-32 -right-24 size-96 rounded-full bg-violet-400/30 blur-3xl" />
      <div className="absolute -bottom-40 -left-20 size-[28rem] rounded-full bg-brand-300/20 blur-3xl" />

      <div className="relative">
        <Logo light />
      </div>

      <div className="relative my-auto max-w-md">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold leading-tight tracking-tight xl:text-5xl"
        >
          Get documents signed, without the paperwork.
        </motion.h2>

        <ul className="mt-10 space-y-4">
          {highlights.map(({ icon: Icon, text }, i) => (
            <motion.li
              key={text}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.1 }}
              className="flex items-center gap-3 text-brand-50"
            >
              <span className="grid size-9 place-items-center rounded-lg bg-white/15 ring-1 ring-white/20 backdrop-blur">
                <Icon size={18} />
              </span>
              {text}
            </motion.li>
          ))}
        </ul>

        {/* Mock signed document */}
        <motion.div
          initial={{ opacity: 0, y: 24, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: -2 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="mt-12 rounded-2xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur-md"
        >
          <div className="space-y-2">
            <div className="h-2 w-3/4 rounded bg-white/30" />
            <div className="h-2 w-full rounded bg-white/20" />
            <div className="h-2 w-5/6 rounded bg-white/20" />
          </div>
          <div className="mt-6 flex items-end justify-between">
            <svg viewBox="0 0 160 50" className="h-10 w-36 text-white" fill="none">
              <path
                d="M4 38c14-4 18-28 30-28 9 0 2 26 14 26 9 0 10-18 20-18 8 0 6 14 16 14 10 0 16-12 28-12 8 0 14 6 26 4"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="[stroke-dasharray:400] [stroke-dashoffset:400] animate-[draw_2.2s_ease-out_0.9s_forwards]"
              />
            </svg>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-1 text-xs font-semibold text-emerald-100 ring-1 ring-emerald-300/30">
              <CheckCircle2 size={13} /> Signed
            </span>
          </div>
        </motion.div>
      </div>

      <p className="relative text-sm text-brand-100/80">
        © {new Date().getFullYear()} eSign. All rights reserved.
      </p>
    </aside>

    {/* Form panel */}
    <main className="relative flex flex-col bg-white">
      <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="relative p-6 lg:hidden">
        <Logo />
      </div>

      <div className="relative flex flex-1 items-center justify-center px-6 py-10 sm:px-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="w-full max-w-sm"
        >
          <Outlet />
        </motion.div>
      </div>
    </main>
  </div>
);

export default AuthLayout;
