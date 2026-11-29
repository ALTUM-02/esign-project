import { useEffect, useRef, useState } from "react";
import SignatureCanvas from "react-signature-canvas";
import { motion } from "framer-motion";
import { Check, Download, Eraser, PenTool, Save, Trash2, Type, Undo2 } from "lucide-react";
import toast from "react-hot-toast";

import { Card, CardHeader, PageHeader } from "../../components/ui";
import Button from "../../components/ui/Button";
import { cn } from "../../lib/format";

type Mode = "draw" | "type";

const COLORS = [
  { name: "Black", value: "#0f172a" },
  { name: "Blue", value: "#1d4ed8" },
  { name: "Indigo", value: "#4f46e5" },
];

const FONTS = [
  { name: "Dancing Script", css: "'Dancing Script', cursive" },
  { name: "Great Vibes", css: "'Great Vibes', cursive" },
  { name: "Caveat", css: "'Caveat', cursive" },
];

/** Render typed text to a transparent PNG */
const renderTypedSignature = async (text: string, fontCss: string, color: string) => {
  const size = 96;
  await document.fonts.load(`${size}px ${fontCss}`);

  const measure = document.createElement("canvas").getContext("2d")!;
  measure.font = `${size}px ${fontCss}`;
  const width = Math.ceil(measure.measureText(text).width) + 40;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = size * 1.6;
  const ctx = canvas.getContext("2d")!;
  ctx.font = `${size}px ${fontCss}`;
  ctx.fillStyle = color;
  ctx.textBaseline = "middle";
  ctx.fillText(text, 20, canvas.height / 2);

  return canvas.toDataURL("image/png");
};

const downloadDataUrl = (dataUrl: string) => {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = "signature.png";
  link.click();
};

const SignaturePadPage = () => {
  const padRef = useRef<SignatureCanvas>(null);

  const [mode, setMode] = useState<Mode>("draw");
  const [color, setColor] = useState(COLORS[0].value);
  const [isEmpty, setIsEmpty] = useState(true);
  const [typed, setTyped] = useState("");
  const [font, setFont] = useState(FONTS[0]);
  const [saved, setSaved] = useState<string | null>(() => localStorage.getItem("signature"));

  /* Redraw existing strokes in the new colour */
  useEffect(() => {
    const pad = padRef.current;
    if (!pad || pad.isEmpty()) return;
    const data = pad.toData().map((stroke) => ({ ...stroke, penColor: color }));
    pad.fromData(data);
  }, [color]);

  const clear = () => {
    padRef.current?.clear();
    setIsEmpty(true);
  };

  const undo = () => {
    const pad = padRef.current;
    if (!pad) return;
    const data = pad.toData();
    data.pop();
    pad.fromData(data);
    setIsEmpty(data.length === 0);
  };

  const buildImage = async (): Promise<string | null> => {
    if (mode === "draw") {
      const pad = padRef.current;
      if (!pad || pad.isEmpty()) {
        toast.error("Draw your signature first");
        return null;
      }
      return pad.getTrimmedCanvas().toDataURL("image/png");
    }

    if (!typed.trim()) {
      toast.error("Type your name first");
      return null;
    }
    return renderTypedSignature(typed.trim(), font.css, color);
  };

  const save = async () => {
    const image = await buildImage();
    if (!image) return;
    localStorage.setItem("signature", image);
    setSaved(image);
    toast.success("Signature saved");
  };

  const download = async () => {
    const image = await buildImage();
    if (image) downloadDataUrl(image);
  };

  const removeSaved = () => {
    localStorage.removeItem("signature");
    setSaved(null);
    toast.success("Saved signature removed");
  };

  const canSubmit = mode === "draw" ? !isEmpty : Boolean(typed.trim());

  return (
    <>
      <PageHeader
        title="My signature"
        description="Draw or type your signature. It's saved in this browser for signing documents."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          {/* Mode + colour */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex rounded-xl bg-slate-100 p-1">
              {(
                [
                  { key: "draw", label: "Draw", icon: PenTool },
                  { key: "type", label: "Type", icon: Type },
                ] as const
              ).map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setMode(key)}
                  className={cn(
                    "relative flex items-center gap-2 rounded-lg px-4 py-1.5 text-sm font-medium transition-colors",
                    mode === key ? "text-slate-900" : "text-slate-500 hover:text-slate-700"
                  )}
                >
                  {mode === key && (
                    <motion.span
                      layoutId="sig-mode"
                      className="absolute inset-0 rounded-lg bg-white shadow-sm"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                    />
                  )}
                  <Icon size={16} className="relative" />
                  <span className="relative">{label}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-500">Ink</span>
              {COLORS.map((c) => (
                <button
                  key={c.value}
                  onClick={() => setColor(c.value)}
                  title={c.name}
                  aria-label={`${c.name} ink`}
                  className={cn(
                    "grid size-7 place-items-center rounded-full ring-2 ring-offset-2 transition",
                    color === c.value ? "ring-brand-500" : "ring-transparent hover:ring-slate-200"
                  )}
                  style={{ backgroundColor: c.value }}
                >
                  {color === c.value && <Check size={14} className="text-white" strokeWidth={3} />}
                </button>
              ))}
            </div>
          </div>

          {/* Canvas / typed input */}
          <div className="relative h-72 overflow-hidden rounded-2xl border-2 border-dashed border-slate-200 bg-white sm:h-80">
            <div className={cn("absolute inset-0", mode !== "draw" && "hidden")}>
              <SignatureCanvas
                ref={padRef}
                penColor={color}
                minWidth={1.2}
                maxWidth={3}
                velocityFilterWeight={0.7}
                onEnd={() => setIsEmpty(false)}
                canvasProps={{
                  className: "size-full cursor-crosshair touch-none",
                  "aria-label": "Signature drawing area",
                }}
              />
              {isEmpty && (
                <p className="pointer-events-none absolute inset-0 grid place-items-center text-slate-300">
                  Sign here
                </p>
              )}
            </div>

            {mode === "type" && (
              <div className="flex size-full flex-col items-center justify-center gap-6 px-6">
                <input
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  placeholder="Type your full name"
                  maxLength={40}
                  autoFocus
                  className="w-full bg-transparent text-center text-5xl outline-none placeholder:text-slate-300 sm:text-6xl"
                  style={{ fontFamily: font.css, color }}
                />
                <div className="flex flex-wrap justify-center gap-2">
                  {FONTS.map((f) => (
                    <button
                      key={f.name}
                      onClick={() => setFont(f)}
                      className={cn(
                        "rounded-lg border px-3 py-1 text-xl transition",
                        font.name === f.name
                          ? "border-brand-500 bg-brand-50 text-brand-700"
                          : "border-slate-200 text-slate-600 hover:border-slate-300"
                      )}
                      style={{ fontFamily: f.css }}
                    >
                      {typed.trim().split(" ")[0] || "Signature"}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Baseline */}
            <div className="pointer-events-none absolute inset-x-10 bottom-16 flex items-center gap-2 text-slate-300">
              <span className="text-lg">×</span>
              <span className="h-px flex-1 bg-slate-200" />
            </div>
          </div>

          {/* Actions */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              {mode === "draw" && (
                <>
                  <Button variant="secondary" size="sm" onClick={undo} disabled={isEmpty}>
                    <Undo2 size={16} /> Undo
                  </Button>
                  <Button variant="secondary" size="sm" onClick={clear} disabled={isEmpty}>
                    <Eraser size={16} /> Clear
                  </Button>
                </>
              )}
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={download} disabled={!canSubmit}>
                <Download size={17} /> Download
              </Button>
              <Button onClick={save} disabled={!canSubmit}>
                <Save size={17} /> Save signature
              </Button>
            </div>
          </div>
        </Card>

        {/* Saved signature */}
        <Card className="flex flex-col">
          <CardHeader title="Saved signature" description="This is what will be placed on documents." />
          <div className="bg-grid-dark flex min-h-44 flex-1 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-6">
            {saved ? (
              <motion.img
                key={saved}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                src={saved}
                alt="Saved signature"
                className="max-h-32 object-contain"
              />
            ) : (
              <p className="text-center text-sm text-slate-400">Nothing saved yet</p>
            )}
          </div>

          {saved && (
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button variant="secondary" size="sm" onClick={() => downloadDataUrl(saved)}>
                <Download size={16} /> Download
              </Button>
              <Button variant="ghost" size="sm" onClick={removeSaved} className="text-rose-600 hover:bg-rose-50 hover:text-rose-700">
                <Trash2 size={16} /> Remove
              </Button>
            </div>
          )}

          <ul className="mt-6 space-y-2 border-t border-slate-100 pt-5 text-xs text-slate-500">
            <li className="flex gap-2"><Check size={14} className="mt-0.5 shrink-0 text-emerald-500" /> Use a mouse, trackpad, stylus or finger</li>
            <li className="flex gap-2"><Check size={14} className="mt-0.5 shrink-0 text-emerald-500" /> Saved with a transparent background</li>
            <li className="flex gap-2"><Check size={14} className="mt-0.5 shrink-0 text-emerald-500" /> Stored only in this browser</li>
          </ul>
        </Card>
      </div>
    </>
  );
};

export default SignaturePadPage;
