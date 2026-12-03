import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

const experiences = [
  {
    role: "Full Stack, Flutter & Backend Developer",
    company: "Sortiq Solutions Pvt. Ltd.",
    duration: "02/2026 – Present",
    location: "Mohali, Punjab, India",
    tag: "CURRENT ROLE",
    highlights: [
      "Built and maintained full-stack web applications using React.js, Next.js, Node.js, Express.js, and MongoDB.",
      "Developed cross-platform mobile applications with Flutter and Dart, integrating REST APIs and local persistence.",
      "Designed and implemented backend services, RESTful endpoints, and database schemas for production workloads.",
      "Collaborated with engineering teams to ship new features, optimize queries, and resolve production issues.",
    ],
  },
];

const Experience = () => {
  return (
    <section className="mx-auto mt-8 sm:mt-12 mb-10 sm:mb-12 w-full" id="experience">
      <div className="mb-4 sm:mb-6 flex flex-wrap items-center justify-between gap-2 border-b-3 sm:border-b-4 border-foreground pb-2 sm:pb-3">
        <div>
          <span className="inline-block border-2 border-foreground bg-primary px-2 py-0.5 text-2xs sm:text-xs font-black uppercase text-primary-foreground shadow-brutal-sm">
            CAREER
          </span>
          <h2 className="text-lg sm:text-2xl md:text-3xl font-black uppercase mt-1">
            PROFESSIONAL EXPERIENCE
          </h2>
        </div>
        <span className="text-2xs sm:text-xs md:text-sm font-black uppercase opacity-70">
          [INDUSTRY WORK]
        </span>
      </div>

      <div className="relative border-l-4 border-foreground pl-4 sm:pl-6 space-y-6">
        {experiences.map((exp) => (
          <article
            key={exp.company}
            className="relative border-3 sm:border-4 border-foreground bg-card p-5 sm:p-6 shadow-brutal transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg"
          >
            <div
              aria-hidden="true"
              className="absolute -left-[26px] sm:-left-[34px] top-6 h-4 w-4 border-2 border-foreground bg-primary"
            />

            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
              <div>
                <span className="inline-block border-2 border-foreground bg-primary px-2.5 py-0.5 text-2xs font-black uppercase text-primary-foreground shadow-brutal-sm mb-2">
                  {exp.tag}
                </span>
                <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-foreground">
                  {exp.role}
                </h3>
                <p className="inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-foreground mt-1">
                  <FaBriefcase className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>{exp.company}</span>
                </p>
              </div>

              <div className="sm:text-right shrink-0 space-y-1">
                <p className="inline-flex sm:flex items-center sm:justify-end gap-1.5 text-xs sm:text-sm font-black text-foreground">
                  <FaCalendarAlt className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>{exp.duration}</span>
                </p>
                <p className="flex items-center sm:justify-end gap-1.5 text-xs font-bold text-muted-foreground">
                  <FaMapMarkerAlt className="h-3.5 w-3.5 shrink-0" />
                  <span>{exp.location}</span>
                </p>
              </div>
            </div>

            <ul className="mt-4 space-y-2 border-t-2 border-foreground/20 pt-3">
              {exp.highlights.map((point, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-muted-foreground leading-relaxed"
                >
                  <span className="text-primary font-black mt-0.5" aria-hidden="true">
                    ▸
                  </span>
                  <span className="break-words">{point}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
