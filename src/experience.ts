export type Role = {
  id: string;
  role: string;
  company: string;
  period: string;
  note?: string;
  summary: string;
  highlights: string[];
};

// Listed in the order they hang on the thread: oldest first.
export const roles: Role[] = [
  {
    id: "lasued",
    role: "IT Support",
    company: "Lagos State University of Education (LASUED)",
    period: "Apr 2024 – Sep 2024",
    note: "SIWES industrial training",
    summary:
      "IT support for students and staff, from computer-based tests to everyday office systems.",
    highlights: [
      "Supported students sitting computer-based tests (CBT), resolving technical issues as they came up.",
      "Monitored the campus network and tracked downtime.",
      "Troubleshot computer faults and assisted with basic hardware repairs.",
      "Handled data entry, document typing and printing for the office.",
    ],
  },
  {
    id: "plethora",
    role: "Software Developer",
    company: "Plethora Technologies",
    period: "Aug 2024 – Present",
    summary:
      "Mobile apps and web dashboards for investment and asset-management teams.",
    highlights: [
      "Build and maintain production React Native and TypeScript apps, alongside React web dashboards for investment and asset-management operations.",
      "Implemented KYC identity verification with Prembly and QoreID for customer onboarding.",
      "Shipped transaction and portfolio-tracking features for financial products used by more than 2,000 active users.",
      "Added product analytics with PostHog and Microsoft Clarity to guide usability fixes and ongoing improvements.",
    ],
  },
  {
    id: "opticom",
    role: "IT Support",
    company: "Opticom Finance",
    period: "Dec 2026 – Present",
    note: "NYSC service year",
    summary:
      "Keeping staff, systems and the office network running at a finance company.",
    highlights: [
      "Resolve day-to-day hardware, software and account issues for staff.",
      "Monitor the office network and keep track of downtime.",
      "Set up and maintain staff computers, printers and other office devices.",
      "Install software and updates across office machines.",
    ],
  },
];

export const defaultRoleId = "plethora";
