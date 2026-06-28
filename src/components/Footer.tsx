import { siteConfig, socials } from "@/data/config";
import { RollText } from "@/components/RollText";

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#1e1e1e] py-16 text-base text-(--muted)">
      <div className="section grid grid-cols-1 items-center gap-12 md:grid-cols-3 md:gap-4">
        {/* Left */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <h3 className="group cursor-default w-fit text-3xl font-bold text-white mb-2"><RollText>{siteConfig.name}</RollText></h3>
          <p className="group cursor-default w-fit text-lg text-(--muted) mb-5 max-w-sm text-balance"><RollText>{siteConfig.title}</RollText></p>
          <div className="flex gap-3">
            {socials.map((social) => {
              const Icon = social.icon;
              const isMail = social.url.startsWith("mailto:");
              return (
                <a 
                  key={social.name}
                  href={social.url} 
                  target={isMail ? "_self" : "_blank"} 
                  rel={isMail ? undefined : "noopener noreferrer"}
                  onClick={(e) => {
                    if (isMail) {
                      e.preventDefault();
                      const emailAddress = social.url.replace("mailto:", "");
                      window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}`, "_blank");
                    }
                  }}
                  className="group p-3 bg-[#242436] rounded-full hover:bg-violet-500/20 transition-colors"
                  aria-label={social.name}
                  title={isMail ? "Left-click for Gmail, Right-click to copy email address" : social.name}
                >
                  <RollText><Icon size={22} /></RollText>
                </a>
              );
            })}
          </div>
        </div>

        {/* Center */}
        <div className="flex flex-col items-center justify-center text-center h-full">
          <div className="mb-6 flex gap-8 text-lg font-medium text-white">
            <a href="/#about" className="group"><RollText>About</RollText></a>
            <a href="/#internships" className="group"><RollText>Internships</RollText></a>
            <a href="/#projects" className="group"><RollText>Projects</RollText></a>
            <a href="/#contact" className="group"><RollText>Contact</RollText></a>
          </div>
          <p className="group cursor-default w-fit mx-auto text-base opacity-80"><RollText>© {year} {siteConfig.name}. All rights reserved.</RollText></p>
        </div>

        {/* Right */}
        <div className="flex justify-center md:justify-end h-full md:items-end">
          <button 
            onClick={scrollToTop}
            className="group text-lg font-medium"
          >
            <RollText>↑ Back to Top</RollText>
          </button>
        </div>
      </div>
    </footer>
  );
}
