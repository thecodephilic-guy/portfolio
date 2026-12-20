"use client";

import * as React from "react";

import { Icons } from "@/components/common/icons";
import { Button } from "@/components/ui/button";

interface CopyEmailButtonProps {
  email: string;
  compact?: boolean;
}

export function CopyEmailButton({ email, compact = false }: CopyEmailButtonProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: clipboard unavailable
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={handleCopy}
      aria-label={copied ? "Email copied to clipboard" : `Copy ${email}`}
      className="h-8 gap-1.5 font-mono text-xs"
    >
      {copied ? (
        <>
          <Icons.check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
          <span>{compact ? "Copied" : "Copied email"}</span>
        </>
      ) : (
        <>
          <Icons.copy className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{compact ? "Copy" : email}</span>
        </>
      )}
    </Button>
  );
}
