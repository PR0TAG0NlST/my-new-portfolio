import { useState } from "react";
import { motion } from "framer-motion";
import { socials } from "@/data/config";
import { DescrambleText } from "@/components/DescrambleText";
import { RollText } from "@/components/RollText";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "YOUR_ACCESS_KEY_HERE",
          subject: "Connection request",
          from_name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000); // Reset after 5s
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch (error) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden pt-0 pb-24 sm:pb-32">
      <div className="section max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-(--accent) sm:text-base">
            <DescrambleText text="Contact" />
          </span>
          <h2 className="group cursor-default w-fit mx-auto mt-2 mb-4 px-2 text-3xl font-bold tracking-tight text-pretty sm:text-5xl md:text-6xl">
            <RollText><DescrambleText text="Let's" /></RollText>{" "}
            <span className="text-gradient-shimmer"><DescrambleText text="Connect" /></span>
          </h2>
          <p className="mx-auto max-w-2xl text-base text-(--muted) sm:text-lg">
            Have a project in mind or want to collaborate? Get in touch!
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-16 md:grid-cols-2">
          {/* Left Column: Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col gap-4"
          >
            <input
              type="text"
              required
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full rounded-md bg-(--card)/50 border border-(--card-border) px-4 py-3 outline-none hover:border-(--accent) focus:border-(--accent) transition-colors text-(--foreground) placeholder:text-(--muted)"
              disabled={status === "loading"}
            />
            <input
              type="email"
              required
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full rounded-md bg-(--card)/50 border border-(--card-border) px-4 py-3 outline-none hover:border-(--accent) focus:border-(--accent) transition-colors text-(--foreground) placeholder:text-(--muted)"
              disabled={status === "loading"}
            />
            <textarea
              required
              placeholder="Message"
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full resize-none rounded-md bg-(--card)/50 border border-(--card-border) px-4 py-3 outline-none hover:border-(--accent) focus:border-(--accent) transition-colors text-(--foreground) placeholder:text-(--muted)"
              disabled={status === "loading"}
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className={`group mt-2 w-full rounded-md py-4 font-medium transition-all ${
                status === "success"
                  ? "bg-green-600 text-white"
                  : status === "error"
                  ? "bg-red-600 text-white"
                  : "bg-[#2a2a2a] text-white hover:bg-[#111] active:scale-[0.98]"
              } disabled:opacity-70 disabled:cursor-not-allowed`}
            >
              {status === "loading"
                ? "Sending..."
                : status === "success"
                ? "Message Sent!"
                : status === "error"
                ? "Error. Try again."
                : <RollText>Send Message</RollText>}
            </button>
          </motion.form>

          {/* Right Column: Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <h3 className="group cursor-default w-fit mb-6 text-2xl font-light text-(--foreground)"><RollText>Connect With Me</RollText></h3>
            <div className="mb-10 flex items-center gap-5">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group text-(--foreground) transition-colors duration-200"
                  aria-label={social.name}
                >
                  <RollText><social.icon size={32} strokeWidth={1.5} /></RollText>
                </a>
              ))}
            </div>

            <div className="mb-8 h-px w-full bg-(--card-border)" />

            <div className="space-y-4 text-sm text-(--muted) leading-relaxed">
              <p>
                <span className="text-(--foreground)">Location:</span> New Delhi, India · Available now
              </p>
              <p>
                <span className="text-(--foreground)">Status:</span> Open to AI/ML & Engineering roles · Full-time
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
