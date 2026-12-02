"use client";

import { Copy, Mail } from "lucide-react";
import { toast } from "sonner";

export default function EmailActions({ email }: { email: string }) {
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      toast.success("Email copied");
    } catch {
      toast.error("Couldn’t copy the email. Select the address above the form to copy it manually.");
    }
  }

  return (
    <div className="grid gap-2 border-b border-border pb-4">
      <div className="flex flex-wrap gap-2">
        <a href={`mailto:${email}`} className="button button-quiet">
          <Mail size={15} aria-hidden="true" /> Email me
        </a>
        <button type="button" className="button button-quiet" onClick={copyEmail}>
          <Copy size={15} aria-hidden="true" /> Copy email
        </button>
      </div>
      <p className="select-text break-all text-sm text-muted-foreground">{email}</p>
    </div>
  );
}
