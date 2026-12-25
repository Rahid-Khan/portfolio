"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="copy-email">
      <div className="copy-row">
        <a href={`mailto:${email}`}>{email}</a>
        <button type="button" onClick={copy}>{status === "copied" ? "Copied" : "Copy"}</button>
      </div>
      <span className="copy-status" role="status">
        {status === "error" && "Couldn’t copy automatically. Select the address to copy it manually."}
      </span>
    </div>
  );
}
