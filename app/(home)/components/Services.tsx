import Link from "next/link";
import { FaGlobe, FaMobileAlt, FaServer, FaArrowRight } from "react-icons/fa";

const services = [
  {
    title: "Web Development",
    tagline: "Frontend & Full-Stack Applications",
    description:
      "Building responsive, accessible web applications and component libraries using React, Next.js, TypeScript, and Tailwind CSS with clean state management and REST API integration.",
    Icon: FaGlobe,
    iconBg: "bg-brutal-cyan",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "MERN Stack"],
    projectRef: {
      name: "Aurenza UI",
      href: "https://aurenza-ui.vercel.app",
    },
  },
  {
    title: "App Development",
    tagline: "Cross-Platform Mobile Clients",
    description:
      "Developing Android and cross-platform mobile applications in Flutter and Dart with local persistence, real-time WebSocket updates, and structured API client layers.",
    Icon: FaMobileAlt,
    iconBg: "bg-brutal-lime",
    technologies: ["Flutter", "Dart", "Android", "SQLite", "WebSockets"],
    projectRef: {
      name: "MusicSync",
      href: "https://github.com/MrAbhi2k3/MusicSync",
    },
  },
  {
    title: "Backend & API Engineering",
    tagline: "REST Services, Bots & Linux",
    description:
      "Designing RESTful APIs, asynchronous Telegram automation bots, database schemas, and custom Linux server environments using Node.js, Python, FastAPI, and Docker.",
    Icon: FaServer,
    iconBg: "bg-brutal-yellow",
    technologies: ["Node.js", "FastAPI", "Python", "MongoDB", "Linux"],
    projectRef: {
      name: "SaavnAPI",
      href: "https://github.com/MrAbhi2k3/SaavnAPI",
    },
  },
];

const Services = () => {
  return (
    <section className="mx-auto mt-8 sm:mt-12 mb-10 sm:mb-12 w-full" id="services">
      <div className="mb-4 sm:mb-6 flex flex-wrap items-center justify-between gap-2 border-b-3 sm:border-b-4 border-foreground pb-2 sm:pb-3">
        <div>
          <span className="inline-block border-2 border-foreground bg-primary px-2 py-0.5 text-2xs sm:text-xs font-black uppercase text-primary-foreground shadow-brutal-sm">
            CAPABILITIES
          </span>
          <h2 className="text-lg sm:text-2xl md:text-3xl font-black uppercase mt-1">
            SERVICES &amp; ENGINEERING
          </h2>
        </div>
        <span className="text-2xs sm:text-xs md:text-sm font-black uppercase opacity-70">
          [03 CORE AREAS]
        </span>
      </div>

      <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
        {services.map((service, index) => (
          <article
            key={service.title}
            className="group flex flex-col justify-between border-3 sm:border-4 border-foreground bg-card p-5 sm:p-6 shadow-brutal transition-all duration-150 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutal-lg"
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center border-2 border-foreground bg-primary text-primary-foreground shadow-brutal-sm">
                  <service.Icon className="h-6 w-6" />
                </div>
                <span className="border-2 border-foreground bg-muted px-2 py-0.5 font-mono text-2xs font-black uppercase text-foreground">
                  0{index + 1}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-foreground">
                {service.title}
              </h3>
              <p className="mt-1 text-xs font-black uppercase tracking-wider text-muted-foreground">
                {service.tagline}
              </p>

              <p className="mt-3 text-sm font-semibold text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t-2 border-foreground/20 space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-foreground bg-muted/60 px-2 py-0.5 text-2xs font-mono font-bold uppercase text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-2xs font-mono font-bold uppercase text-muted-foreground">
                  REF:
                </span>
                <Link
                  href={service.projectRef.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-black uppercase text-foreground underline underline-offset-4 hover:text-primary"
                >
                  <span>{service.projectRef.name}</span>
                  <FaArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Services;
