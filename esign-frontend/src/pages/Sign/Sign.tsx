import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, FileText, PenTool, UploadCloud } from "lucide-react";

import { Card, CardHeader, EmptyState, PageHeader, Skeleton } from "../../components/ui";
import { buttonStyles } from "../../components/ui/Button";
import { useDocuments } from "../../lib/useDocuments";
import { cn, formatDate } from "../../lib/format";

const Sign = () => {
  const { documents, loading } = useDocuments();
  const signature = localStorage.getItem("signature");
  const pending = documents.filter((d) => !d.signed);

  const steps = [
    { label: "Create your signature", done: Boolean(signature), to: "/signature" },
    { label: "Upload a PDF", done: documents.length > 0, to: "/upload" },
    { label: "Open the document to sign", done: documents.some((d) => d.signed), to: "/documents" },
  ];

  return (
    <>
      <PageHeader title="Sign a document" description="Pick a pending document and add your signature." />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6">
          {/* Checklist */}
          <Card>
            <CardHeader title="Getting ready" description="Three quick steps" />
            <ol className="space-y-3">
              {steps.map((step, i) => (
                <li key={step.label}>
                  <Link
                    to={step.to}
                    className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-slate-50"
                  >
                    <span
                      className={cn(
                        "grid size-8 shrink-0 place-items-center rounded-full text-sm font-semibold",
                        step.done ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-500"
                      )}
                    >
                      {step.done ? <CheckCircle2 size={17} /> : i + 1}
                    </span>
                    <span className={cn("text-sm font-medium", step.done ? "text-slate-400 line-through" : "text-slate-700")}>
                      {step.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </Card>

          {/* Signature preview */}
          <Card>
            <CardHeader title="Your signature" />
            <div className="bg-grid-dark flex h-28 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-4">
              {signature ? (
                <img src={signature} alt="Your signature" className="max-h-20 object-contain" />
              ) : (
                <p className="text-sm text-slate-400">No signature yet</p>
              )}
            </div>
            <Link to="/signature" className={buttonStyles("secondary", "sm", "mt-4 w-full")}>
              <PenTool size={15} /> {signature ? "Change signature" : "Create signature"}
            </Link>
          </Card>
        </div>

        {/* Pending documents */}
        <Card className="lg:col-span-2">
          <CardHeader
            title="Waiting for signature"
            description={loading ? "Loading…" : `${pending.length} document${pending.length === 1 ? "" : "s"} pending`}
          />

          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-16" />
              ))}
            </div>
          ) : pending.length === 0 ? (
            <EmptyState
              icon={<CheckCircle2 />}
              title={documents.length ? "All documents are signed" : "Nothing to sign yet"}
              description={documents.length ? "Nice work — you're all caught up." : "Upload a PDF to start signing."}
              action={
                <Link to="/upload" className={buttonStyles("primary")}>
                  <UploadCloud size={17} /> Upload PDF
                </Link>
              }
            />
          ) : (
            <ul className="divide-y divide-slate-100">
              {pending.map((doc) => (
                <li key={doc.id}>
                  <Link
                    to={`/documents/${doc.id}`}
                    className="group -mx-2 flex items-center gap-4 rounded-xl px-2 py-3.5 transition hover:bg-slate-50"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-rose-50 text-rose-500">
                      <FileText size={20} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium text-slate-900">{doc.title}</span>
                      <span className="block text-xs text-slate-500">Uploaded {formatDate(doc.uploaded_at)}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 opacity-0 transition group-hover:opacity-100">
                      Open <ArrowRight size={15} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  );
};

export default Sign;
