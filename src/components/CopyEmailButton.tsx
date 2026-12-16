"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

type CopyEmailButtonProps = {
  email: string;
  label: string;
  copiedLabel: string;
  errorLabel: string;
};

type CopyStatus = "idle" | "copied" | "error";

export function CopyEmailButton({ email, label, copiedLabel, errorLabel }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function copyEmail() {
    let copied = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const textArea = document.createElement("textarea");
        textArea.value = email;
        textArea.setAttribute("readonly", "");
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.select();
        copied = document.execCommand("copy");
        document.body.removeChild(textArea);
      } catch {
        copied = false;
      }
    }

    setStatus(copied ? "copied" : "error");

    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setStatus("idle"), 2400);
  }

  const text = status === "copied" ? copiedLabel : status === "error" ? errorLabel : label;

  return (
    <button type="button" onClick={copyEmail} className="btn btn-ghost-inverse w-full">
      {status === "copied" ? (
        <Check aria-hidden="true" size={15} strokeWidth={2} />
      ) : (
        <Copy aria-hidden="true" size={15} strokeWidth={1.9} />
      )}
      <span aria-live="polite">{text}</span>
    </button>
  );
}
