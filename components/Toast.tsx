"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export type ToastData = { tone: "success" | "error"; title: string; message?: string };

/**
 * Small notification that slides up in the bottom-right corner and hides itself after a few seconds.
 * Usage: const [toast, setToast] = useState<ToastData | null>(null); … <Toast toast={toast} onClose={() => setToast(null)} />
 */
export function Toast({ toast, onClose, duration = 6000 }: { toast: ToastData | null; onClose: () => void; duration?: number }) {
  const [shown, setShown] = useState(false);
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose; // always call the latest onClose
  });
  const timers = useRef<number[]>([]);

  const dismiss = () => {
    setShown(false);
    timers.current.push(window.setTimeout(() => closeRef.current(), 250));
  };

  useEffect(() => {
    if (!toast) return;
    const list = timers.current;
    const raf = requestAnimationFrame(() => setShown(true));
    list.push(
      window.setTimeout(() => {
        setShown(false);
        list.push(window.setTimeout(() => closeRef.current(), 250));
      }, duration),
    );
    return () => {
      cancelAnimationFrame(raf);
      list.forEach(clearTimeout);
      list.length = 0;
    };
  }, [toast, duration]);

  if (!toast || typeof document === "undefined") return null;
  const ok = toast.tone === "success";

  return createPortal(
    <div
      role={ok ? "status" : "alert"}
      aria-live={ok ? "polite" : "assertive"}
      className={`fixed inset-x-4 bottom-4 z-[60] ml-auto flex max-w-sm items-start gap-4 rounded-md border border-ivory/15 bg-navy p-5 text-ivory shadow-[0_16px_40px_rgba(22,33,61,0.35)] transition duration-300 ease-out motion-reduce:transition-none sm:inset-x-auto sm:bottom-6 sm:right-6 ${
        shown ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      }`}
    >
      <span
        aria-hidden="true"
        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${ok ? "bg-gold text-navy" : "bg-[#B42318] text-white"}`}
      >
        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          {ok ? <path d="M3.5 8.5 6.5 11.5 12.5 5" /> : <path d="M5 5l6 6M11 5l-6 6" />}
        </svg>
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="font-semibold">{toast.title}</span>
        {toast.message && <span className="text-sm leading-relaxed text-muted-light">{toast.message}</span>}
      </span>
      <button type="button" onClick={dismiss} aria-label="Dismiss" className="-mr-2 -mt-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-muted-lighter hover:text-ivory">
        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M4 4l8 8M12 4l-8 8" />
        </svg>
      </button>
    </div>,
    document.body,
  );
}
