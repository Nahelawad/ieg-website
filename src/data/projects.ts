export interface Project {
  id: string;
  image: string;
  gallery: string[];
  title: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  location: {
    en: string;
    ar: string;
  };
}

export const projects: Project[] = [
  {
    id: "project-01",
    image: "/images/projects/project-1.jpg",
    gallery: [
      "/images/projects/project-1.jpg",
    ],
    title: {
      en: "Project",
      ar: "مشروع",
    },
    description: {
      en: "Project description goes here.",
      ar: "وصف المشروع هنا.",
    },
    location: {
      en: "Location to be added",
      ar: "سيتم إضافة الموقع",
    },
  },
  {
    id: "project-02",
    image: "/images/projects/project-2.jpg",
    gallery: [
      "/images/projects/project-2.jpg",
    ],
    title: {
      en: "Project",
      ar: "مشروع",
    },
    description: {
      en: "Project description goes here.",
      ar: "وصف المشروع هنا.",
    },
    location: {
      en: "Location to be added",
      ar: "سيتم إضافة الموقع",
    },
  },
];