export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  score: string;
}

export const educationList: EducationItem[] = [
  {
    id: "mjpru",
    institution: "Mahatma Jyotiba Phule Rohilkhand University",
    degree:
      "Bachelor of Technology (B.Tech) in Computer Science & Information Technology (CSIT)",
    period: "Nov. 2022 – Aug. 2026",
    score: "CGPA: 8.02/10",
  },
];
