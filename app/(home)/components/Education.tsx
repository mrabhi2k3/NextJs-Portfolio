import { FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

const primaryEducation = {
  degree: "Bachelor of Technology in Computer Science & Engineering",
  institution: "Swami Vivekananda Institute of Engineering & Technology",
  duration: "09/2022 – 2026",
  location: "Chandigarh, Punjab",
  tag: "UNDERGRADUATE DEGREE",
};

const secondaryEducation = [
  {
    degree: "Intermediate of Science (10+2)",
    institution: "Barhi Inter College",
    duration: "2019 – 2021",
    location: "Hazaribagh, Jharkhand",
    tag: "SENIOR SECONDARY",
  },
  {
    degree: "Matriculation (10th Standard)",
    institution: "Divine Public School",
    duration: "2019",
    location: "Hazaribagh, Jharkhand",
    tag: "SECONDARY",
  },
];

const Education = () => {
  return (
    <section className="mx-auto mt-8 sm:mt-12 mb-10 sm:mb-12 w-full" id="education">
      <div className="mb-4 sm:mb-6 flex flex-wrap items-center justify-between gap-2 border-b-3 sm:border-b-4 border-foreground pb-2 sm:pb-3">
        <div>
          <span className="inline-block border-2 border-foreground bg-primary px-2 py-0.5 text-2xs sm:text-xs font-black uppercase text-primary-foreground shadow-brutal-sm">
            ACADEMICS
          </span>
          <h2 className="text-lg sm:text-2xl md:text-3xl font-black uppercase mt-1">
            EDUCATION
          </h2>
        </div>
        <span className="text-2xs sm:text-xs md:text-sm font-black uppercase opacity-70">
          [ACADEMIC BACKGROUND]
        </span>
      </div>

      <div className="space-y-4">
        {/* Primary Degree Card */}
        <article className="border-3 sm:border-4 border-l-8 border-foreground border-l-brutal-cyan bg-card p-5 sm:p-6 shadow-brutal">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <span className="inline-block border-2 border-foreground bg-brutal-cyan px-2.5 py-0.5 text-2xs sm:text-xs font-black uppercase text-black shadow-brutal-sm mb-2">
                {primaryEducation.tag}
              </span>
              <h3 className="text-lg sm:text-2xl font-black uppercase tracking-tight flex items-center gap-2.5 text-foreground">
                <FaGraduationCap className="h-5 w-5 sm:h-6 sm:w-6 text-primary shrink-0" />
                <span>{primaryEducation.degree}</span>
              </h3>
              <p className="mt-1.5 text-sm sm:text-base font-bold text-muted-foreground">
                {primaryEducation.institution}
              </p>
            </div>

            <div className="sm:text-right shrink-0 border-t sm:border-t-0 border-foreground/20 pt-2.5 sm:pt-0 space-y-1">
              <p className="inline-flex sm:flex items-center sm:justify-end gap-1.5 text-sm sm:text-base font-black text-foreground">
                <FaCalendarAlt className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>{primaryEducation.duration}</span>
              </p>
              <p className="flex items-center sm:justify-end gap-1.5 text-xs sm:text-sm font-bold text-muted-foreground">
                <FaMapMarkerAlt className="h-3.5 w-3.5 shrink-0" />
                <span>{primaryEducation.location}</span>
              </p>
            </div>
          </div>
        </article>

        {/* Compact Secondary & Higher-Secondary Cards */}
        <div className="grid gap-4 sm:grid-cols-2">
          {secondaryEducation.map((edu) => (
            <article
              key={edu.degree}
              className="border-2 sm:border-3 border-foreground bg-card p-4 shadow-brutal-sm flex flex-col justify-between gap-2"
            >
              <div>
                <span className="inline-block border border-foreground bg-muted px-2 py-0.5 text-2xs font-mono font-bold uppercase text-foreground mb-1.5">
                  {edu.tag}
                </span>
                <h3 className="text-sm sm:text-base font-black uppercase tracking-tight text-foreground">
                  {edu.degree}
                </h3>
                <p className="mt-0.5 text-xs sm:text-sm font-bold text-muted-foreground">
                  {edu.institution}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-foreground/15 text-xs font-bold text-muted-foreground">
                <span className="inline-flex items-center gap-1 text-foreground">
                  <FaCalendarAlt className="h-3 w-3 text-primary" />
                  {edu.duration}
                </span>
                <span className="inline-flex items-center gap-1">
                  <FaMapMarkerAlt className="h-3 w-3" />
                  {edu.location}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
