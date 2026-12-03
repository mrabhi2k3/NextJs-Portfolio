import Image from "next/image";
import Link from "next/link";
import Resume from "./Resume";
import { FaEnvelope, FaArrowRight, FaGithub, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";

const HeroSection = () => {
  return (
    <section className="brutal-card mx-auto w-full bg-card p-5 sm:p-8 md:p-10 mb-10 overflow-hidden">
      <div className="grid items-center gap-8 lg:gap-12 md:grid-cols-[1.35fr,1fr]">
        <div className="space-y-4 sm:space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 border-2 border-foreground bg-brutal-lime px-2.5 py-1 text-xs font-black uppercase text-black shadow-brutal-sm">
              <span className="h-2 w-2 rounded-full bg-black" aria-hidden="true" />
              AVAILABLE FOR OPPORTUNITIES
            </span>
            <span className="inline-flex items-center border-2 border-foreground bg-muted px-2.5 py-1 text-xs font-mono font-bold uppercase text-foreground">
              FULL STACK &amp; SYSTEMS
            </span>
          </div>

          <p className="text-sm sm:text-base font-bold uppercase tracking-wider text-muted-foreground">
            Abhishek Kumar{" "}
            <span className="text-foreground font-black">— Software Engineer</span>
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] font-black leading-[1.06] tracking-tight uppercase break-words">
            Building{" "}
            <span className="inline-block border-3 sm:border-4 border-foreground bg-brutal-yellow px-2.5 py-0.5 text-black shadow-brutal -rotate-1">
              Full-Stack
            </span>{" "}
            Web Apps, APIs &amp; Tools
          </h1>

          <p className="text-base sm:text-lg font-semibold leading-relaxed text-muted-foreground max-w-2xl break-words">
            I design and build web applications with React, Next.js, and TypeScript, backend services with Node.js and Python (FastAPI), cross-platform mobile apps with Flutter, and custom Linux automation workflows.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Resume />

            <Link
              href="#projects"
              className="brutal-btn bg-brutal-yellow text-black px-5 sm:px-6 py-2.5 text-xs sm:text-sm font-black tracking-wider gap-2"
            >
              <span>VIEW PROJECTS</span>
              <FaArrowRight className="h-3.5 w-3.5 shrink-0" />
            </Link>

            <a
              href="mailto:abhishek.kumar.idev@gmail.com"
              className="brutal-btn bg-card text-foreground px-5 sm:px-6 py-2.5 text-xs sm:text-sm font-black tracking-wider gap-2"
            >
              <FaEnvelope className="h-3.5 w-3.5 shrink-0" />
              <span>EMAIL ME</span>
            </a>
          </div>
        </div>

        <aside
          aria-label="Developer Profile Card"
          className="mx-auto w-full max-w-[320px] sm:max-w-[340px] border-3 sm:border-4 border-foreground bg-background p-3 sm:p-4 shadow-brutal-lg"
        >
          <div className="relative w-full aspect-[4/4] border-2 border-foreground bg-muted overflow-hidden">
            <Image
              src="https://i.postimg.cc/VkJVJGJC/circulardp.webp"
              alt="Abhishek Kumar"
              width={360}
              height={360}
              className="w-full h-full object-cover"
              priority
            />
          </div>

          <div className="mt-3 space-y-2 border-t-2 border-foreground pt-3">
            <div>
              <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-foreground">
                Abhishek Kumar
              </h2>
              <p className="text-xs sm:text-sm font-bold text-muted-foreground">
                Full Stack Developer
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-muted-foreground">
                <FaMapMarkerAlt className="h-3.5 w-3.5 text-foreground shrink-0" />
                <span>Mohali, India</span>
              </span>

              <div className="flex items-center gap-1.5">
                <Link
                  href="https://github.com/MrAbhi2k3"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="border-2 border-foreground bg-card p-1.5 text-foreground shadow-brutal-sm transition hover:bg-primary hover:text-primary-foreground"
                >
                  <FaGithub className="h-4 w-4" />
                </Link>
                <Link
                  href="https://www.linkedin.com/in/KumaarAbhishek/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="border-2 border-foreground bg-card p-1.5 text-foreground shadow-brutal-sm transition hover:bg-primary hover:text-primary-foreground"
                >
                  <FaLinkedin className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default HeroSection;
