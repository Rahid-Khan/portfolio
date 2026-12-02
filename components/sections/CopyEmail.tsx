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
    <>
      <button type="button" className="button secondary" onClick={copy}>Copy email</button>
      <span className="copy-status" role="status">
        {status === "copied" && "Email copied."}
        {status === "error" && "Couldn’t copy automatically. Select the address to copy it manually."}
      </span>
    </>
  );
}
