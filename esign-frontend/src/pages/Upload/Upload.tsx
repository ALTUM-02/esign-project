import { useRef, useState, type DragEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, FileText, ShieldCheck, Type, UploadCloud, X } from "lucide-react";
import toast from "react-hot-toast";

import { Card, PageHeader } from "../../components/ui";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { uploadDocument } from "../../services/documentService";
import { apiErrorMessage } from "../../services/api";
import { cn, formatBytes } from "../../lib/format";

const MAX_SIZE = 20 * 1024 * 1024; // 20 MB

const Upload = () => {
  const navigate = useNavigate();
  const fileInput = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ title?: string; file?: string }>({});

  const pickFile = (candidate?: File | null) => {
    if (!candidate) return;

    const isPdf =
      candidate.type === "application/pdf" || candidate.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      setErrors((e) => ({ ...e, file: "Only PDF files are supported" }));
      return;
    }
    if (candidate.size > MAX_SIZE) {
      setErrors((e) => ({ ...e, file: "File is larger than 20 MB" }));
      return;
    }

    setFile(candidate);
    setErrors((e) => ({ ...e, file: undefined }));

    if (!title) {
      setTitle(candidate.name.replace(/\.pdf$/i, "").replace(/[_-]+/g, " "));
    }
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    pickFile(e.dataTransfer.files?.[0]);
  };

  const handleUpload = async (e: FormEvent) => {
    e.preventDefault();

    const nextErrors: typeof errors = {};
    if (!title.trim()) nextErrors.title = "Give your document a title";
    if (!file) nextErrors.file = "Choose a PDF to upload";
    setErrors(nextErrors);
    if (nextErrors.title || nextErrors.file) return;

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("file", file!);

    try {
      setLoading(true);
      setProgress(0);
      const doc = await uploadDocument(formData, setProgress);

      toast.success("PDF uploaded successfully");
      navigate(`/documents/${doc.id}`);
    } catch (err) {
      toast.error(apiErrorMessage(err, "Upload failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        to="/documents"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft size={16} /> Back to documents
      </Link>

      <PageHeader title="Upload a document" description="Add a PDF you'd like to sign or keep on file." />

      <Card className="p-6 sm:p-8">
        <form onSubmit={handleUpload} className="space-y-6">
          {/* Drop zone */}
          <div>
            <input
              ref={fileInput}
              type="file"
              accept="application/pdf,.pdf"
              className="hidden"
              onChange={(e) => {
                pickFile(e.target.files?.[0]);
                e.target.value = "";
              }}
            />

            <AnimatePresence mode="wait">
              {file ? (
                <motion.div
                  key="file"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="flex items-center gap-4 rounded-2xl border border-brand-200 bg-brand-50/50 p-4"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-rose-500 text-white shadow-sm">
                    <FileText size={22} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-slate-900">{file.name}</p>
                    <p className="text-sm text-slate-500">{formatBytes(file.size)} · PDF document</p>
                  </div>
                  {!loading && (
                    <button
                      type="button"
                      onClick={() => setFile(null)}
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-white hover:text-rose-600"
                      aria-label="Remove file"
                    >
                      <X size={18} />
                    </button>
                  )}
                </motion.div>
              ) : (
                <motion.button
                  key="drop"
                  type="button"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => fileInput.current?.click()}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={onDrop}
                  className={cn(
                    "flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-14 text-center transition-all",
                    dragging
                      ? "scale-[1.01] border-brand-500 bg-brand-50"
                      : errors.file
                        ? "border-rose-300 bg-rose-50/40"
                        : "border-slate-200 bg-slate-50/60 hover:border-brand-300 hover:bg-brand-50/40"
                  )}
                >
                  <span
                    className={cn(
                      "mb-4 grid size-14 place-items-center rounded-2xl transition",
                      dragging ? "bg-brand-600 text-white" : "bg-white text-brand-600 shadow-sm ring-1 ring-slate-200"
                    )}
                  >
                    <UploadCloud size={26} />
                  </span>
                  <p className="font-semibold text-slate-900">
                    {dragging ? "Drop it here" : (
                      <>
                        <span className="text-brand-600">Click to upload</span> or drag and drop
                      </>
                    )}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">PDF only, up to 20 MB</p>
                </motion.button>
              )}
            </AnimatePresence>

            {errors.file && <p className="mt-2 text-xs font-medium text-rose-600">{errors.file}</p>}
          </div>

          <Input
            label="Document title"
            placeholder="e.g. Rental agreement 2026"
            icon={<Type />}
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) setErrors((x) => ({ ...x, title: undefined }));
            }}
            error={errors.title}
          />

          {loading && (
            <div>
              <div className="mb-1.5 flex justify-between text-xs font-medium text-slate-500">
                <span>Uploading…</span>
                <span>{progress}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <motion.div
                  className="h-full rounded-full bg-linear-to-r from-brand-500 to-violet-500"
                  animate={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck size={16} className="text-emerald-500" />
              Only you can see the documents you upload.
            </p>
            <Button type="submit" loading={loading} size="lg">
              {!loading && <UploadCloud size={18} />}
              {loading ? "Uploading…" : "Upload PDF"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default Upload;
