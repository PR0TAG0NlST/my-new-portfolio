export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
  deviceType: "desktop" | "mobile";
  bgColor?: string;
  screenshots?: string[];
  category?: "ai-ml" | "web" | "hardware";
}

export const projects: Project[] = [
  // ─── AI/ML Projects ────────────────────────────────────────────────
  {
    id: "synapse",
    title: "Synapse — AI Powered Study Tool",
    description: "Full-featured SPA with AI-generated flashcards, quizzes, progress tracking, and social features. Integrates Gemini API for intelligent content generation with real-time Firestore backend.",
    tags: ["JavaScript", "Tailwind CSS", "Firebase", "Gemini API"],
    demo: "https://synapse-indol.vercel.app",
    featured: true,
    deviceType: "desktop",
    bgColor: "bg-linear-to-br from-violet-600/90 to-indigo-600/90",
    screenshots: ["/assets/synapse.png"],
    category: "ai-ml",
  },
  {
    id: "face-recognition",
    title: "Deep Learning Face Recognition",
    description: "Real-time facial recognition system with GUI and activity logging. Uses EfficientNetB0 for feature extraction, SVM classifier, and OpenCV for live camera processing.",
    tags: ["TensorFlow", "OpenCV", "SVM", "Python"],
    featured: true,
    deviceType: "desktop",
    bgColor: "bg-linear-to-br from-cyan-600/90 to-teal-600/90",
    screenshots: ["/assets/face_detector.webp"],
    category: "ai-ml",
  },
  {
    id: "nn-pid",
    title: "Neural Network PID Controller",
    description: "Adaptive controller for nonlinear, time-varying systems using a neural network gain scheduler. Trained with custom cost function, outperforming traditional Ziegler-Nichols PID.",
    tags: ["MATLAB", "Neural Networks", "Control Systems"],
    featured: true,
    deviceType: "desktop",
    bgColor: "bg-linear-to-br from-amber-600/90 to-orange-600/90",
    screenshots: ["/assets/NN-PID.png"],
    category: "hardware",
  },
  {
    id: "campus-connect",
    title: "Campus Connect — Grievance Portal",
    description: "Full-stack MVC web application for complaint submission and admin workflow. Features role-based login, anonymous complaints, filtering, dashboard analytics, and secure file uploads.",
    tags: ["Python", "Flask", "SQLAlchemy", "Bootstrap"],
    featured: true,
    deviceType: "desktop",
    bgColor: "bg-linear-to-br from-emerald-600/90 to-green-600/90",
    screenshots: ["/assets/Campus-connect.png"],
    category: "web",
  },
  // ─── Web Projects ──────────────────────────────────────────────────
  {
    id: "kaaya",
    title: "Kaaya Beauty Parlour",
    description: "A responsive landing page for a top-rated beauty salon in Lajpat Nagar. Features a clean UI, smooth mobile navigation, and clear calls-to-action.",
    tags: ["HTML", "CSS", "JS"],
    github: "https://github.com/PR0TAG0NlST/kaaya-website",
    demo: "https://kaaya-alpha.vercel.app",
    featured: true,
    deviceType: "desktop",
    bgColor: "bg-linear-to-br from-violet-500/90 to-fuchsia-500/90",
    screenshots: [
      "/assets/kaaya.png",
    ],
    category: "web",
  },
  {
    id: "cafe",
    title: "Foodcourt House Takeway",
    description: "A responsive landing page for an artisanal cafe in Hauz Khas Village. Designed with a boutique aesthetic emphasizing clean UI and local SEO.",
    tags: ["HTML", "CSS"],
    github: "https://github.com/PR0TAG0NlST/foodcourt-house-takeaway",
    demo: "https://foodcourthousetakeway.vercel.app",
    featured: true,
    deviceType: "mobile",
    bgColor: "bg-linear-to-br from-blue-500/90 to-cyan-500/90",
    screenshots: [
      "/assets/resized-images/cafe-phone.png",
    ],
    category: "web",
  },
  {
    id: "yoga",
    title: "Aatmspand Yoga Center",
    description: "A serene, responsive landing page for a yoga studio in GK II. Uses elegant typography, clear pricing tiers, and Google Maps integration.",
    tags: ["HTML", "CSS", "JS"],
    github: "https://github.com/PR0TAG0NlST/aatmspand-yoga",
    demo: "https://aatmspandyoga.vercel.app",
    featured: true,
    deviceType: "desktop",
    bgColor: "bg-linear-to-br from-emerald-500/90 to-teal-500/90",
    screenshots: [
      "/assets/yoga.png",
    ],
    category: "web",
  },
  {
    id: "salon",
    title: "Aastha Unisex Salon",
    description: "A high-conversion landing page for a hairdressing studio in New Delhi. Prominently integrates social proof and responsive local business features.",
    tags: ["HTML", "CSS", "JS"],
    github: "https://github.com/PR0TAG0NlST/aastha-salon",
    demo: "https://aasthasalon.vercel.app",
    featured: true,
    deviceType: "mobile",
    bgColor: "bg-linear-to-br from-purple-500/90 to-pink-500/90",
    screenshots: [
      "/assets/resized-images/Salon-Phone.png",
    ],
    category: "web",
  },
];
