import { useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  FileText,
  PenTool,
  TrendingUp,
  UploadCloud,
} from "lucide-react";

import { Card, CardHeader, EmptyState, PageHeader, Skeleton, StatusBadge } from "../../components/ui";
import { buttonStyles } from "../../components/ui/Button";
import { useAuth } from "../../context/AuthContext";
import { useDocuments } from "../../lib/useDocuments";
import { cn, formatDate, greeting, timeAgo } from "../../lib/format";

const CHART_DAYS = 14;

const StatCard = ({
  label,
  value,
  icon,
  tone,
  footer,
  index,
}: {
  label: string;
  value: ReactNode;
  icon: ReactNode;
  tone: string;
  footer?: ReactNode;
  index: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.06 }}
  >
    <Card className="h-full transition-shadow hover:shadow-lg">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <span className={cn("grid size-10 place-items-center rounded-xl [&>svg]:size-5", tone)}>{icon}</span>
      </div>
      <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">{value}</p>
      {footer && <div className="mt-2 text-xs text-slate-500">{footer}</div>}
    </Card>
  </motion.div>
);

const quickActions = [
  {
    to: "/upload",
    title: "Upload a PDF",
    text: "Add a new document to sign",
    icon: UploadCloud,
    tone: "bg-brand-50 text-brand-600",
  },
  {
    to: "/signature",
    title: "Draw signature",
    text: "Create or update your signature",
    icon: PenTool,
    tone: "bg-violet-50 text-violet-600",
  },
  {
    to: "/documents",
    title: "Browse documents",
    text: "Search and open your files",
    icon: FileText,
    tone: "bg-sky-50 text-sky-600",
  },
];

const Dashboard = () => {
  const { user } = useAuth();
  const { documents, loading, error, reload } = useDocuments();
  const signature = localStorage.getItem("signature");
  const [now] = useState(() => Date.now());

  const stats = useMemo(() => {
    const total = documents.length;
    const signed = documents.filter((d) => d.signed).length;
    const pending = total - signed;
    const rate = total ? Math.round((signed / total) * 100) : 0;

    const weekAgo = now - 7 * 24 * 60 * 60 * 1000;
    const thisWeek = documents.filter((d) => new Date(d.uploaded_at).getTime() >= weekAgo).length;

    return { total, signed, pending, rate, thisWeek };
  }, [documents, now]);

  const chartData = useMemo(() => {
    const days = Array.from({ length: CHART_DAYS }, (_, i) => {
      const date = new Date(now);
      date.setHours(0, 0, 0, 0);
      date.setDate(date.getDate() - (CHART_DAYS - 1 - i));
      return date;
    });

    return days.map((day) => {
      const key = day.toDateString();
      return {
        label: day.toLocaleDateString(undefined, { day: "numeric", month: "short" }),
        uploads: documents.filter((d) => new Date(d.uploaded_at).toDateString() === key).length,
      };
    });
  }, [documents, now]);

  const recent = documents.slice(0, 5);

  return (
    <>
      <PageHeader
        title={
          <>
            {greeting()}, <span className="text-brand-600">{user?.username ?? "there"}</span> 👋
          </>
        }
        description="Here's what's happening with your documents."
        actions={
          <>
            <Link to="/signature" className={buttonStyles("secondary")}>
              <PenTool size={17} />
              My signature
            </Link>
            <Link to="/upload" className={buttonStyles("primary")}>
              <UploadCloud size={17} />
              Upload PDF
            </Link>
          </>
        }
      />

      {error && (
        <div className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
          <button onClick={reload} className="font-semibold underline-offset-2 hover:underline">
            Retry
          </button>
        </div>
      )}

      {/* Stats */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-36 rounded-2xl" />)
        ) : (
          <>
            <StatCard
              index={0}
              label="Total documents"
              value={stats.total}
              icon={<FileText />}
              tone="bg-brand-50 text-brand-600"
              footer={
                <span className="inline-flex items-center gap-1">
                  <TrendingUp size={13} className="text-emerald-500" />
                  {stats.thisWeek} uploaded this week
                </span>
              }
            />
            <StatCard
              index={1}
              label="Signed"
              value={stats.signed}
              icon={<CheckCircle2 />}
              tone="bg-emerald-50 text-emerald-600"
              footer="Completed and stored"
            />
            <StatCard
              index={2}
              label="Pending"
              value={stats.pending}
              icon={<Clock3 />}
              tone="bg-amber-50 text-amber-600"
              footer={stats.pending ? "Waiting for your signature" : "You're all caught up"}
            />
            <StatCard
              index={3}
              label="Completion rate"
              value={`${stats.rate}%`}
              icon={<TrendingUp />}
              tone="bg-violet-50 text-violet-600"
              footer={
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${stats.rate}%` }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="h-full rounded-full bg-linear-to-r from-brand-500 to-violet-500"
                  />
                </div>
              }
            />
          </>
        )}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Activity chart */}
        <Card className="lg:col-span-2">
          <CardHeader title="Upload activity" description={`Documents uploaded in the last ${CHART_DAYS} days`} />
          <div className="h-64">
            {loading ? (
              <Skeleton className="h-full" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="uploadsFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis
                    dataKey="label"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 12, fill: "#94a3b8" }}
                    interval="preserveStartEnd"
                    minTickGap={24}
                  />
                  <YAxis
                    allowDecimals={false}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 12, fill: "#94a3b8" }}
                  />
                  <Tooltip
                    cursor={{ stroke: "#c7d2fe", strokeWidth: 1.5 }}
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid #e2e8f0",
                      boxShadow: "0 10px 30px -10px rgb(15 23 42 / .2)",
                      fontSize: 13,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="uploads"
                    name="Uploads"
                    stroke="#4f46e5"
                    strokeWidth={2.5}
                    fill="url(#uploadsFill)"
                    activeDot={{ r: 5, strokeWidth: 0 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </Card>

        {/* Signature card */}
        <Card className="flex flex-col">
          <CardHeader title="Your signature" description="Used when signing documents" />
          <div className="bg-grid-dark flex flex-1 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50 p-6">
            {signature ? (
              <img src={signature} alt="Your saved signature" className="max-h-28 object-contain" />
            ) : (
              <div className="text-center">
                <PenTool className="mx-auto mb-2 text-slate-300" size={32} />
                <p className="text-sm text-slate-500">No signature saved yet</p>
              </div>
            )}
          </div>
          <Link to="/signature" className={buttonStyles("secondary", "md", "mt-4 w-full")}>
            {signature ? "Update signature" : "Create signature"}
          </Link>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Recent documents */}
        <Card padded={false} className="overflow-hidden lg:col-span-2">
          <div className="p-6 pb-0">
            <CardHeader
              title="Recent documents"
              description="Your latest uploads"
              action={
                <Link
                  to="/documents"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
                >
                  View all <ArrowRight size={15} />
                </Link>
              }
            />
          </div>

          {loading ? (
            <div className="space-y-3 p-6 pt-0">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-12" />
              ))}
            </div>
          ) : recent.length === 0 ? (
            <div className="p-6 pt-0">
              <EmptyState
                icon={<FileText />}
                title="No documents yet"
                description="Upload your first PDF to get started."
                action={
                  <Link to="/upload" className={buttonStyles("primary")}>
                    <UploadCloud size={17} /> Upload PDF
                  </Link>
                }
              />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-y border-slate-100 bg-slate-50/70 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-6 py-3">Document</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="hidden px-6 py-3 sm:table-cell">Uploaded</th>
                    <th className="px-6 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recent.map((doc) => (
                    <tr key={doc.id} className="group transition-colors hover:bg-slate-50/70">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-rose-50 text-rose-500">
                            <FileText size={17} />
                          </span>
                          <span className="font-medium text-slate-900">{doc.title}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge signed={doc.signed} />
                      </td>
                      <td className="hidden px-6 py-4 text-slate-500 sm:table-cell">
                        {formatDate(doc.uploaded_at)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link
                          to={`/documents/${doc.id}`}
                          className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-500 transition hover:bg-brand-50 hover:text-brand-700"
                        >
                          Open <ArrowUpRight size={15} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        {/* Quick actions + timeline */}
        <div className="space-y-6">
          <Card>
            <CardHeader title="Quick actions" />
            <div className="space-y-2">
              {quickActions.map(({ to, title, text, icon: Icon, tone }) => (
                <Link
                  key={to}
                  to={to}
                  className="group flex items-center gap-3 rounded-xl border border-transparent p-3 transition hover:border-slate-200 hover:bg-slate-50"
                >
                  <span className={cn("grid size-10 place-items-center rounded-xl", tone)}>
                    <Icon size={19} />
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-semibold text-slate-900">{title}</span>
                    <span className="block text-xs text-slate-500">{text}</span>
                  </span>
                  <ArrowRight
                    size={16}
                    className="text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-slate-500"
                  />
                </Link>
              ))}
            </div>
          </Card>

          {!loading && recent.length > 0 && (
            <Card>
              <CardHeader title="Recent activity" />
              <ol className="relative space-y-5 border-l border-slate-200 pl-5">
                {recent.slice(0, 4).map((doc) => (
                  <li key={doc.id} className="relative">
                    <span
                      className={cn(
                        "absolute -left-[26.5px] top-1 size-3 rounded-full ring-4 ring-white",
                        doc.signed ? "bg-emerald-500" : "bg-brand-500"
                      )}
                    />
                    <p className="text-sm text-slate-700">
                      {doc.signed ? "Signed" : "Uploaded"}{" "}
                      <span className="font-semibold text-slate-900">{doc.title}</span>
                    </p>
                    <p className="text-xs text-slate-400">{timeAgo(doc.uploaded_at)}</p>
                  </li>
                ))}
              </ol>
            </Card>
          )}
        </div>
      </div>
    </>
  );
};

export default Dashboard;
