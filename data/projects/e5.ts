
import { ProjectProps } from "@/types/types";

export const projects_e5: ProjectProps[] = [
  // COMPANY PROJECTS
  {
    title: "eFinance – Finance Application Kiosk",
    desc: "Built a role-based desktop kiosk for Finance users to access company applications, including SAP, with centralized user and application management.",
    role: "Full-Stack Developer",
    stack: ["C#", "Windows Forms", ".NET"],
    list: {
      githubLink: "",
      documentationLink: "",
      websiteLink: "",
    },
    image: ["/projets/school/images/efinance.png"],
    status: "Completed",
    favorite: true,
  },
  {
    title: "Production Transition Checklist – Report Generation",
    desc: "Created Crystal Reports integrated with the production database to generate transition checklists.",
    role: "SAP Developer",
    stack: ["Crystal Reports", "MsSQL", "SAP"],
    list: {
      githubLink: "",
      documentationLink: "",
      websiteLink: "",
    },
    image: ["/projets/school/images/SAPChecklist.png"],
    status: "Completed",
    favorite: true,
  },
  {
    title: "Transition Checklist – Desktop Application",
    desc: "Built a C# desktop application integrated with Crystal Reports to view and print production transition checklists.",
    role: "Full-Stack Developer",
    stack: ["C#", "Windows Forms","Crystal Reports"],
    list: {
      githubLink: "",
      documentationLink: "",
      websiteLink: "",
    },
    image: ["/projets/school/images/TransitionChecklist.png"],
    status: "Completed",
    favorite: true,
  },

  // ACADEMIC PROJECTS
  {
    title: "LoanAssist – Employee Loan Management System",
    desc: "Developed a web-based loan management system for employee loan processing and record maintenance. (Capstone Project)",
    role: "Full-Stack Developer",
    stack: ["PHP Laravel", "React.js", "MySQL"],
    list: {
      githubLink: "https://github.com/Drwillieong/Caps-LoanManagement",
      documentationLink: "",
      websiteLink: "https://leimco.tech/",
    },
    image: ["/projets/school/images/Leimco.png"],
    status: "Completed",
    favorite: true,
  },
  {
    title: "WashItEasy – Laundry Booking & Appointment System",
    desc: "Created a client-based laundry booking system for our Software Engineering subject, featuring custom appointment scheduling.",
    role: "Full-Stack Developer",
    stack: ["Next.js", "Tailwind CSS", "Convex"],
    list: {
      githubLink: "https://github.com/Drwillieong/SE",
      documentationLink: "",
      websiteLink: "https://washitizy.netlify.app/",
    },
    image: ["/projets/school/images/WashIt.png"],
    status: "Completed",
    favorite: true,
  },
  {
    title: "HanapSarap",
    desc: "Created for our second-year Web Development subject to help students discover nearby food spots and hangout places.",
    role: "Full-Stack Developer",
    stack: ["HTML", "CSS", "JavaScript"],
    list: {
      githubLink: "https://github.com/Drwillieong/GroupProject-HanapSarap",
      documentationLink: "",
      websiteLink: "https://hanap-sarap.netlify.app/",
    },
    image: ["/projets/school/images/HanapSarap.png"],
    status: "Completed",
    favorite: true,
  },
];
