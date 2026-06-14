import { Experience } from "./types";

export const experiences: Experience[] = [
  {
    company: "Urban Company",
    location: "Gurugram, India",
    startDate: "Jul 2025",
    endDate: "Present",
    title: "Software Engineer",
    achievements: [
      {
        text: "Built an OTA release system for microfrontends, improving new-bundle adoption to 95% of new sessions and reducing release time from hours to less than 15 minutes.",
        highlights: [
          { text: "OTA release system", color: "text-primary" },
          { text: "95%", color: "text-primary" },
          { text: "less than 15 minutes", color: "text-primary" },
        ],
      },
      {
        text: "Enabled instant rollback flows, enabling less than 5-minute revert time during canary failures or bundle corruption.",
        highlights: [
          { text: "instant rollback", color: "text-primary" },
          { text: "5-minute", color: "text-primary" },
        ],
      },
      {
        text: "Designed Amazon BMS CRM integration (mTLS) for Locks, replacing a broken SP-API pipeline and restoring automated order fulfillment after months of manual creation.",
        highlights: [
          { text: "Amazon BMS CRM integration", color: "text-primary" },
          { text: "mTLS", color: "text-primary" },
        ],
      },
      {
        text: "Led ADS–DC parity across 150+ React Native components, reducing design-to-dev handoff time by 40% and design QA back-and-forth by 60%.",
        highlights: [
          { text: "ADS–DC parity", color: "text-primary" },
          { text: "150+", color: "text-primary" },
          { text: "40%", color: "text-primary" },
          { text: "60%", color: "text-primary" },
        ],
      },
    ],
    technologies: [
      "Node.js",
      "TypeScript",
      "React Native",
      "Jenkins",
      "Airflow",
      "MongoDB",
      "Kafka",
    ],
  },
  {
    company: "Zelo Innovations Pvt. Ltd.",
    location: "Delhi, India",
    startDate: "Jun 2024",
    endDate: "Jul 2024",
    title: "Software Engineer Intern",
    achievements: [
      {
        text: "Engineered a RAG pipeline with hybrid search, improving retrieval accuracy by 20%, leading to 50% fewer failed queries.",
        highlights: [
          { text: "RAG pipeline", color: "text-primary" },
          { text: "20%", color: "text-primary" },
          { text: "50%", color: "text-primary" },
        ],
      },
      {
        text: "Created a Mock Server leveraging Mockoon, reducing API testing time by 35%.",
        highlights: [
          { text: "Mock Server", color: "text-primary" },
          { text: "Mockoon", color: "text-primary" },
          { text: "35%", color: "text-primary" },
        ],
      },
      {
        text: "Revamped the frontend by collaborating with the design team, increasing user engagement by 15%.",
        highlights: [{ text: "15%", color: "text-primary" }],
      },
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "Pinecone",
    ],
  },
];
