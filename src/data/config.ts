import { Briefcase, Linkedin, Mail, type LucideIcon } from "lucide-react";

export interface Social {
  name: string;
  url: string;
  icon: LucideIcon;
}

export const socials: Social[] = [
  {
    name: "Contra",
    url: "https://contra.com/shubham_jha_wuh58wrp",
    icon: Briefcase,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/shubham-jha-bvcoe/",
    icon: Linkedin,
  },
  {
    name: "Email",
    url: "mailto:shubhamjhajsw@gmail.com",
    icon: Mail,
  },
];

export const siteConfig = {
  name: "Shubham Jha",
  title: "Instrumentation & Control Engineer",
  description: "Recent ICE graduate building intelligent systems across industrial automation, deep learning, and full-stack development.",
};
