import Image from "next/image";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface SignatureMarkProps {
  className?: string;
  priority?: boolean;
  alt?: string;
}

/**
 * Renders the light/dark adaptive signature image using theme visibility classes.
 */
export function SignatureMark({
  className = "h-7 w-auto",
  priority = false,
  alt = siteConfig.authorName,
}: SignatureMarkProps) {
  return (
    <>
      <Image
        src="/signature-black.png"
        alt={alt}
        width={128}
        height={32}
        className={cn("theme-logo-black object-contain", className)}
        priority={priority}
      />
      <Image
        src="/signature-white.png"
        alt={alt}
        width={128}
        height={32}
        className={cn("theme-logo-white object-contain", className)}
        priority={priority}
      />
    </>
  );
}
