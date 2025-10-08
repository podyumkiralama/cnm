// components/Accordion.jsx
"use client";
import { useState } from "react";

export default function Accordion({ items }) {
  const [open, setOpen] = useState(null);
  return (
    <div className="space-y-3">
      {items.map((it, idx) => {
        const isOpen = open === idx;
        return (
          <div key={idx} className="rounded-xl border bg-white shadow-sm">
            <button
              className="w-full px-4 py-3 text-left flex items-center justify-between gap-4"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : idx)}
            >
              <span className="font-medium">{it.q}</span>
              <span
                className={`inline-flex h-6 w-6 items-center justify-center rounded-full border text-sm transition ${
                  isOpen ? "rotate-90" : ""
                }`}
              >
                ➜
              </span>
            </button>
            {isOpen && (
              <div className="px-4 pb-4 pt-1 text-neutral/80 leading-relaxed">
                {it.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}