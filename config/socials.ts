import type { ComponentType } from "react";

import { Icons } from "@/components/common/icons";
import { siteConfig } from "@/config/site";

export interface SocialInterface {
  name: string;
  username: string;
  icon: ComponentType<{ className?: string }>;
  link: string;
}

export const SocialLinks: SocialInterface[] = [
  {
    name: "GitHub",
    username: "@thecodephilic-guy",
    icon: Icons.gitHub,
    link: siteConfig.links.github,
  },
  {
    name: "LinkedIn",
    username: "Sohail Ansari",
    icon: Icons.linkedin,
    link: siteConfig.links.linkedin,
  },
  {
    name: "LeetCode",
    username: siteConfig.leetcodeUsername,
    icon: Icons.leetcode,
    link: siteConfig.links.leetcode,
  },
  {
    name: "X",
    username: "@codephilic_guy",
    icon: Icons.twitter,
    link: siteConfig.links.twitter,
  },
  {
    name: "Email",
    username: siteConfig.email,
    icon: Icons.gmail,
    link: `mailto:${siteConfig.email}`,
  },
];
