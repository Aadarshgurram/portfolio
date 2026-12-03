import { useEffect, useRef, useState } from "react";
import * as pdfjs from "pdfjs-dist";
import workerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;

/**
 * Draws page 1 of a PDF onto a canvas.
 * Loads lazily: it only renders once it scrolls near the screen.
 */
export default function PdfPreview({ src, width = 420 }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [state, setState] = useState("loading"); // loading | ready | error

  // start rendering only when near the viewport
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "250px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !src) return;
    let cancelled = false;
    let task;

    (async () => {
      try {
        task = pdfjs.getDocument(encodeURI(src));
        const pdf = await task.promise;
        const page = await pdf.getPage(1);
        const base = page.getViewport({ scale: 1 });
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: (width * dpr) / base.width });

        const canvas = canvasRef.current;
        if (!canvas || cancelled) return;
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
        if (!cancelled) setState("ready");
      } catch {
        if (!cancelled) setState("error");
      }
    })();

    return () => {
      cancelled = true;
      if (task) task.destroy();
    };
  }, [visible, src, width]);

  return (
    <div ref={wrapRef} className={`pdf-preview ${state}`}>
      <canvas ref={canvasRef} />
      {state === "error" && <span className="pdf-preview-msg">Preview unavailable</span>}
    </div>
  );
}
