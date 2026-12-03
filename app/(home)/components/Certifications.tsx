import { FaCertificate, FaShieldAlt, FaPython, FaDatabase } from "react-icons/fa";

const certifications = [
  {
    title: "Certified in Cybersecurity (CC)",
    issuer: "ISC2 & LinkedIn",
    type: "CERTIFICATION",
    details:
      "Foundational security principles, incident response, network security, and access control.",
    Icon: FaShieldAlt,
    bg: "bg-brutal-pink",
  },
  {
    title: "MERN Stack Full Stack",
    issuer: "MindCode Lab",
    type: "COURSE COMPLETION",
    details:
      "End-to-end full-stack web development with React, Node.js, Express.js, and MongoDB.",
    Icon: FaCertificate,
    bg: "bg-brutal-lime",
  },
  {
    title: "SQL for Data Analytics",
    issuer: "L&T",
    type: "COURSE COMPLETION",
    details:
      "Relational queries, query optimization, and database integration with Python and MERN.",
    Icon: FaDatabase,
    bg: "bg-brutal-orange",
  },
  {
    title: "Basics with Python",
    issuer: "Udemy",
    type: "COURSE COMPLETION",
    details:
      "Core Python libraries, command-line tooling, data structures, and scripting.",
    Icon: FaPython,
    bg: "bg-brutal-yellow",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Great Learning",
    type: "COURSE COMPLETION",
    details:
      "Network inspection, port scanning fundamentals, and security protocols.",
    Icon: FaShieldAlt,
    bg: "bg-brutal-cyan",
  },
];

const Certifications = () => {
  return (
    <section className="mx-auto mt-8 sm:mt-12 mb-10 sm:mb-12 w-full" id="certifications">
      <div className="mb-4 sm:mb-6 flex flex-wrap items-center justify-between gap-2 border-b-3 sm:border-b-4 border-foreground pb-2 sm:pb-3">
        <div>
          <span className="inline-block border-2 border-foreground bg-primary px-2 py-0.5 text-2xs sm:text-xs font-black uppercase text-primary-foreground shadow-brutal-sm">
            CREDENTIALS
          </span>
          <h2 className="text-lg sm:text-2xl md:text-3xl font-black uppercase mt-1">
            CERTIFICATIONS &amp; COURSES
          </h2>
        </div>
        <span className="text-2xs sm:text-xs md:text-sm font-black uppercase opacity-70">
          [{certifications.length} COMPLETED]
        </span>
      </div>

      <div className="grid gap-3.5 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map(({ title, issuer, type, details, Icon }) => (
          <article
            key={title}
            className="flex flex-col justify-between border-2 sm:border-3 border-foreground bg-card p-4 sm:p-5 shadow-brutal transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="inline-flex border-2 border-foreground bg-primary p-2 text-primary-foreground shadow-brutal-sm">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <span className="border border-foreground bg-muted px-2 py-0.5 text-2xs font-mono font-bold uppercase text-foreground">
                  {type}
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-black uppercase tracking-tight text-foreground break-words">
                {title}
              </h3>
              <p className="mt-0.5 text-xs font-bold uppercase text-muted-foreground">
                {issuer}
              </p>
              <p className="mt-2 text-xs sm:text-sm font-semibold text-muted-foreground leading-relaxed break-words">
                {details}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
