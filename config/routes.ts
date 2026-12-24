export interface NavItem {
  title: string;
  href: string;
  sectionId?: string;
}

export const routesConfig: { mainNav: NavItem[] } = {
  mainNav: [
    {
      title: "LeetCode",
      href: "/#leetcode",
      sectionId: "leetcode",
    },
    {
      title: "Experience",
      href: "/#experience",
      sectionId: "experience",
    },
    {
      title: "Open Source",
      href: "/#open-source",
      sectionId: "open-source",
    },
    {
      title: "Projects",
      href: "/#projects",
      sectionId: "projects",
    },
    {
      title: "Skills",
      href: "/#skills",
      sectionId: "skills",
    },
    {
      title: "Education",
      href: "/#education",
      sectionId: "education",
    },
    {
      title: "Contact",
      href: "/#contact",
      sectionId: "contact",
    },
  ],
};
