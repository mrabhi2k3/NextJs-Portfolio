import Link from "next/link";
import { FaGithub, FaLinkedin, FaFilePdf, FaArrowUp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="mt-10 border-t-4 border-foreground bg-card py-5 px-4 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div>
          <p className="text-sm font-black uppercase tracking-tight text-foreground">
            Abhishek Kumar
          </p>
          <a
            href="mailto:abhishek.kumar.idev@gmail.com"
            className="text-xs font-mono font-bold text-muted-foreground underline underline-offset-4 hover:text-foreground break-all"
          >
            abhishek.kumar.idev@gmail.com
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <Link
            href="https://github.com/MrAbhi2k3"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border-2 border-foreground bg-background px-2.5 py-1 text-xs font-black uppercase text-foreground shadow-brutal-sm transition hover:bg-primary hover:text-primary-foreground"
          >
            <FaGithub className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </Link>
          <Link
            href="https://www.linkedin.com/in/KumaarAbhishek/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border-2 border-foreground bg-background px-2.5 py-1 text-xs font-black uppercase text-foreground shadow-brutal-sm transition hover:bg-primary hover:text-primary-foreground"
          >
            <FaLinkedin className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </Link>
          <a
            href="/resume.pdf"
            download="Abhishek_Kumar_Resume.pdf"
            className="inline-flex items-center gap-1.5 border-2 border-foreground bg-background px-2.5 py-1 text-xs font-black uppercase text-foreground shadow-brutal-sm transition hover:bg-primary hover:text-primary-foreground"
          >
            <FaFilePdf className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 border-2 border-foreground bg-brutal-yellow px-2.5 py-1 text-xs font-black uppercase text-black shadow-brutal-sm transition hover:-translate-y-0.5"
          >
            <FaArrowUp className="h-3 w-3" />
            <span>Top</span>
          </a>
        </div>

        <p className="text-2xs sm:text-xs font-black uppercase tracking-wider text-muted-foreground">
          © {new Date().getFullYear()} Abhishek Kumar. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
