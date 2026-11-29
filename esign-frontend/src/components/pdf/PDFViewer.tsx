import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { AlertTriangle, Loader2, ZoomIn, ZoomOut } from "lucide-react";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

type Props = {
  fileUrl?: string;
  onLoaded?: (pages: number) => void;
};

const ZOOM_STEPS = [0.6, 0.75, 0.9, 1, 1.15, 1.3, 1.5];

const PDFViewer = ({ fileUrl = "", onLoaded }: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [numPages, setNumPages] = useState(0);
  const [width, setWidth] = useState(800);
  const [zoomIndex, setZoomIndex] = useState(3);
  const [failed, setFailed] = useState(false);

  /* Fit pages to the available width */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.min(entry.contentRect.width - 32, 900));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const zoom = ZOOM_STEPS[zoomIndex];

  return (
    <div ref={containerRef} className="relative">
      {/* Toolbar */}
      {numPages > 0 && (
        <div className="sticky top-20 z-10 mx-auto mb-4 flex w-fit items-center gap-1 rounded-xl border border-slate-200 bg-white/90 p-1 shadow-soft backdrop-blur">
          <button
            onClick={() => setZoomIndex((i) => Math.max(0, i - 1))}
            disabled={zoomIndex === 0}
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 disabled:opacity-40"
            aria-label="Zoom out"
          >
            <ZoomOut size={17} />
          </button>
          <span className="w-14 text-center text-xs font-semibold tabular-nums text-slate-600">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => setZoomIndex((i) => Math.min(ZOOM_STEPS.length - 1, i + 1))}
            disabled={zoomIndex === ZOOM_STEPS.length - 1}
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 disabled:opacity-40"
            aria-label="Zoom in"
          >
            <ZoomIn size={17} />
          </button>
          <span className="mx-1 h-5 w-px bg-slate-200" />
          <span className="px-2 text-xs font-medium text-slate-500">
            {numPages} page{numPages > 1 ? "s" : ""}
          </span>
        </div>
      )}

      <div className="overflow-x-auto">
        <Document
          file={fileUrl}
          onLoadSuccess={({ numPages: pages }) => {
            setNumPages(pages);
            onLoaded?.(pages);
          }}
          onLoadError={(error) => {
            console.error("PDF load error:", error);
            setFailed(true);
          }}
          loading={
            <div className="flex flex-col items-center justify-center gap-3 py-24 text-slate-500">
              <Loader2 className="animate-spin text-brand-600" size={28} />
              <span className="text-sm">Loading document…</span>
            </div>
          }
          error={
            failed ? (
              <div className="flex flex-col items-center justify-center gap-3 py-24 text-center">
                <span className="grid size-12 place-items-center rounded-2xl bg-amber-50 text-amber-600">
                  <AlertTriangle size={24} />
                </span>
                <p className="font-semibold text-slate-900">Couldn't display this PDF</p>
                <p className="max-w-xs text-sm text-slate-500">
                  The file may be missing on the server. Try opening it in a new tab.
                </p>
              </div>
            ) : undefined
          }
          className="flex flex-col items-center gap-6"
        >
          {Array.from({ length: numPages }, (_, index) => (
            <div key={index} className="overflow-hidden rounded-lg bg-white shadow-lg ring-1 ring-slate-200">
              <Page pageNumber={index + 1} width={Math.max(width, 280) * zoom} />
            </div>
          ))}
        </Document>
      </div>
    </div>
  );
};

export default PDFViewer;
