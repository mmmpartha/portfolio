export type CareerRole = {
  id: string;
  period: string;
  role: string;
  company: string;
  summary: string;
  highlight: boolean;
  achievements: string[];
  tags: string[];
  metric?: { value: string; label: string };
};

export const career: CareerRole[] = [
  {
    id: "labglo",
    period: "Aug 2022 – Oct 2023",
    role: "Software Engineer Intern",
    company: "Labglo",
    summary: "Ed-tech for NEET aspirants",
    highlight: false,
    metric: { value: "10K+", label: "Learners" },
    achievements: [
      "NEET Question Bank — native Android for aspirants",
      "Offline tests, timed quizzes, and performance analytics",
      "25% crash reduction through testing and structured code review",
      "Play Store release maintained at 4.2+ rating",
    ],
    tags: ["Android", "Kotlin", "Java", "SQLite"],
  },
  {
    id: "digitan",
    period: "Jan 2023 – Aug 2023",
    role: "Software Engineer",
    company: "Digitan Technologies",
    summary: "Client Android apps end to end",
    highlight: false,
    achievements: [
      "Built Android apps for multiple client projects",
      "UI implementation, REST APIs, and Play Store releases",
    ],
    tags: ["Android", "Kotlin", "REST APIs", "Play Store"],
  },
  {
    id: "yat",
    period: "Sep 2023 – Feb 2025",
    role: "Associate Software Engineer",
    company: "Your Automation Technologist",
    summary: "CRM & event apps in a fast-moving startup",
    highlight: false,
    metric: { value: "3", label: "Apps shipped" },
    achievements: [
      "Android Robo CRM — cross-platform B2B sales automation on iOS & Android",
      "Buddy for Events — ticketing, real-time check-in, Razorpay payments",
      "50% engagement lift through mobile UX and push notification strategy",
      "Delivered production apps in an agile startup environment",
    ],
    tags: ["React Native", "Razorpay", "Socket.io", "FCM"],
  },
  {
    id: "indiafilings",
    period: "Apr 2025 – Present",
    role: "Mobile App Developer",
    company: "IndiaFilings",
    summary: "Production fintech & compliance on iOS & Android",
    highlight: true,
    metric: { value: "100K+", label: "App downloads" },
    achievements: [
      "Ship and maintain React Native apps for IndiaFilings & Ledgers.cloud",
      "Native SDKs, payment gateways, and location tracking for compliance workflows",
      "KYC upload, OCR, view, download, and share for business verification",
      "Ledgers modules: items, contacts, quotes, invoices, estimates, receipts",
      "In-app GST: OTP verification, GSTR-1, GSTR-3B, and Nil GST returns",
      "35% performance gain via bundle optimization, lazy loading, and profiling",
    ],
    tags: ["React Native", "iOS", "Android", "SDK", "Payments", "OCR / KYC", "GST"],
  },
];

export const defaultCareerId =
  career.find((j) => j.highlight)?.id ?? career[career.length - 1]!.id;
