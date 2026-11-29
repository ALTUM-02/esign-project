import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, Download, ExternalLink, FileSearch, PenTool } from "lucide-react";

import PDFViewer from "../../components/pdf/PDFViewer";
import { Card, EmptyState, Skeleton, StatusBadge } from "../../components/ui";
import { buttonStyles } from "../../components/ui/Button";
import { useDocuments } from "../../lib/useDocuments";
import { mediaUrl } from "../../services/api";
import { formatDate } from "../../lib/format";

const DocumentView = () => {
  const { id } = useParams();
  const { documents, loading, error } = useDocuments();

  const doc = useMemo(() => documents.find((d) => d.id === Number(id)), [documents, id]);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-24 rounded-2xl" />
        <Skeleton className="h-[60vh] rounded-2xl" />
      </div>
    );
  }

  if (error || !doc) {
    return (
      <EmptyState
        icon={<FileSearch />}
        title={error ? "Couldn't load this document" : "Document not found"}
        description={error || "It may have been removed, or it belongs to another account."}
        action={
          <Link to="/documents" className={buttonStyles("primary")}>
            Back to documents
          </Link>
        }
      />
    );
  }

  const viewUrl = mediaUrl(doc.signed_file || doc.file);

  return (
    <>
      <Link
        to="/documents"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft size={16} /> All documents
      </Link>

      <Card className="mb-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="truncate text-2xl font-bold tracking-tight text-slate-900">{doc.title}</h1>
              <StatusBadge signed={doc.signed} />
            </div>
            <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-500">
              <CalendarDays size={15} />
              Uploaded {formatDate(doc.uploaded_at)}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {doc.file && (
              <a href={mediaUrl(doc.file)} target="_blank" rel="noreferrer" className={buttonStyles("secondary")}>
                <ExternalLink size={16} /> Open original
              </a>
            )}
            {doc.signed_file ? (
              <a href={mediaUrl(doc.signed_file)} target="_blank" rel="noreferrer" className={buttonStyles("primary")}>
                <Download size={16} /> Signed PDF
              </a>
            ) : (
              <Link to="/signature" className={buttonStyles("primary")}>
                <PenTool size={16} /> Prepare signature
              </Link>
            )}
          </div>
        </div>
      </Card>

      <div className="bg-grid-dark rounded-2xl border border-slate-200/80 bg-slate-100/70 py-6">
        {viewUrl ? (
          <PDFViewer fileUrl={viewUrl} />
        ) : (
          <p className="py-24 text-center text-sm text-slate-500">This document has no file attached.</p>
        )}
      </div>
    </>
  );
};

export default DocumentView;
