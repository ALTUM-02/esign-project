import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Download, Eye, FileText, Search, UploadCloud } from "lucide-react";

import { Card, EmptyState, PageHeader, Skeleton, StatusBadge } from "../../components/ui";
import { buttonStyles } from "../../components/ui/Button";
import { useDocuments } from "../../lib/useDocuments";
import { mediaUrl } from "../../services/api";
import { cn, formatDate } from "../../lib/format";

type Filter = "all" | "pending" | "signed";

const Documents = () => {
  const { documents, loading, error, reload } = useDocuments();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(
    () => ({
      all: documents.length,
      pending: documents.filter((d) => !d.signed).length,
      signed: documents.filter((d) => d.signed).length,
    }),
    [documents]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return documents.filter((doc) => {
      if (filter === "signed" && !doc.signed) return false;
      if (filter === "pending" && doc.signed) return false;
      return !q || doc.title.toLowerCase().includes(q);
    });
  }, [documents, query, filter]);

  const tabs: { key: Filter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "pending", label: "Pending" },
    { key: "signed", label: "Signed" },
  ];

  return (
    <>
      <PageHeader
        title="Documents"
        description="All the PDFs you've uploaded, in one place."
        actions={
          <Link to="/upload" className={buttonStyles("primary")}>
            <UploadCloud size={17} />
            Upload PDF
          </Link>
        }
      />

      {/* Toolbar */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={cn(
                "relative rounded-lg px-4 py-1.5 text-sm font-medium transition-colors",
                filter === tab.key ? "text-white" : "text-slate-600 hover:text-slate-900"
              )}
            >
              {filter === tab.key && (
                <motion.span
                  layoutId="doc-filter"
                  className="absolute inset-0 rounded-lg bg-slate-900"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                />
              )}
              <span className="relative">
                {tab.label}
                <span className={cn("ml-1.5 text-xs", filter === tab.key ? "text-slate-300" : "text-slate-400")}>
                  {counts[tab.key]}
                </span>
              </span>
            </button>
          ))}
        </div>

        <div className="relative sm:w-72">
          <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search documents…"
            className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm shadow-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
          />
        </div>
      </div>

      {error && (
        <div className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
          <button onClick={reload} className="font-semibold hover:underline">
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-52 rounded-2xl" />
          ))}
        </div>
      ) : visible.length === 0 ? (
        documents.length === 0 ? (
          <EmptyState
            icon={<FileText />}
            title="No documents yet"
            description="Upload a PDF and it will show up here, ready to be signed."
            action={
              <Link to="/upload" className={buttonStyles("primary")}>
                <UploadCloud size={17} /> Upload your first PDF
              </Link>
            }
          />
        ) : (
          <EmptyState
            icon={<Search />}
            title="No matching documents"
            description="Try a different search term or filter."
            action={
              <button
                onClick={() => {
                  setQuery("");
                  setFilter("all");
                }}
                className={buttonStyles("secondary")}
              >
                Clear filters
              </button>
            }
          />
        )
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((doc, i) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.04, 0.3) }}
            >
              <Card padded={false} className="group flex h-full flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lg">
                {/* Thumbnail */}
                <Link
                  to={`/documents/${doc.id}`}
                  className="bg-grid-dark relative flex h-32 items-center justify-center border-b border-slate-100 bg-linear-to-br from-slate-50 to-slate-100"
                >
                  <div className="relative h-20 w-16 rounded-md bg-white shadow-md ring-1 ring-slate-200 transition-transform group-hover:-rotate-3 group-hover:scale-105">
                    <div className="space-y-1 p-2">
                      <div className="h-1 w-8 rounded bg-slate-200" />
                      <div className="h-1 w-10 rounded bg-slate-100" />
                      <div className="h-1 w-9 rounded bg-slate-100" />
                      <div className="h-1 w-7 rounded bg-slate-100" />
                    </div>
                    <span className="absolute bottom-1.5 left-1.5 rounded bg-rose-500 px-1 text-[9px] font-bold text-white">
                      PDF
                    </span>
                  </div>
                  <span className="absolute right-3 top-3">
                    <StatusBadge signed={doc.signed} />
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="truncate font-semibold text-slate-900" title={doc.title}>
                    {doc.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">Uploaded {formatDate(doc.uploaded_at)}</p>

                  <div className="mt-auto flex gap-2 pt-5">
                    <Link to={`/documents/${doc.id}`} className={buttonStyles("secondary", "sm", "flex-1")}>
                      <Eye size={16} /> Open
                    </Link>
                    {doc.signed_file && (
                      <a
                        href={mediaUrl(doc.signed_file)}
                        target="_blank"
                        rel="noreferrer"
                        className={buttonStyles("primary", "sm", "flex-1")}
                      >
                        <Download size={16} /> Signed PDF
                      </a>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </>
  );
};

export default Documents;
