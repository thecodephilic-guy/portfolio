"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

import { Icons } from "@/components/common/icons";
import { Button } from "@/components/ui/button";

export function ModeToggle() {
  const { setTheme, resolvedTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    if (systemTheme && nextTheme === systemTheme) {
      setTheme("system");
    } else {
      setTheme(nextTheme);
    }
  };

  if (!mounted) {
    return (
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="h-9 w-9 shrink-0"
        aria-label="Toggle color theme"
        disabled
      >
        <Icons.sun className="h-4 w-4 opacity-0" aria-hidden="true" />
      </Button>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="h-9 w-9 shrink-0"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? (
        <Icons.sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Icons.moon className="h-4 w-4" aria-hidden="true" />
      )}
    </Button>
  );
}
