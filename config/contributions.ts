export interface OpenSourceRole {
  id: string;
  role: string;
  project: string;
  tagline: string;
  location: string;
  summary: string;
  technologies: string[];
  issueLabel?: string;
  link?: string;
}

export interface ContributionItem {
  repo: string;
  repoOwner: string;
  contributionDescription: string;
  link: string;
  issueLabel?: string;
}

export const openSourceRoles: OpenSourceRole[] = [
  {
    id: "prav",
    role: "Open Source Contributor",
    project: "Prav",
    tagline: "Prav — an XMPP based private messenger.",
    location: "Tamil Nadu, India",
    summary:
      "Extending Quicksy's backend with custom username functionality using Java and Spark Framework, integrating with ejabberd, which is an XMPP server.",
    technologies: ["Java", "Spark Framework", "ejabberd", "XMPP"],
    issueLabel: "issue #28",
    link: "https://codeberg.org/prav/pravserver/pulls/28",
  },
];

export const communityContributions: ContributionItem[] = [
  {
    repo: "exoscale-academy",
    repoOwner: "Layer5",
    contributionDescription:
      "Converted static architecture images into interactive Meshery Designs and embedded them into Exoscale Academy course content.",
    link: "https://github.com/layer5io/exoscale-academy/issues/173",
    issueLabel: "issue #173",
  },
  {
    repo: "exoscale-academy",
    repoOwner: "Layer5",
    contributionDescription:
      "Designed and integrated a Kubernetes architecture Meshery Design, transforming conceptual diagrams into executable, interactive learning assets.",
    link: "https://github.com/layer5io/exoscale-academy/issues/175",
    issueLabel: "issue #175",
  },
  {
    repo: "landing",
    repoOwner: "Open Healthcare Network",
    contributionDescription:
      "Fixed Community Fly-out Menu which hid itself unless you move your cursor through the desired path.",
    link: "https://github.com/ohcnetwork/landing/issues/10",
    issueLabel: "issue #10",
  },
];
