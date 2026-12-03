import { FaTrophy, FaCalendarAlt } from "react-icons/fa";

const achievements = [
  {
    title: "Google Ideathon",
    organizer: "Google Student Developer Club (SVIET)",
    date: "07/05/2025",
    description:
      "Presented an innovation-focused project concept at the campus ideathon organized by GDSC SVIET.",
    tag: "IDEATHON",
    accent: "bg-brutal-yellow",
  },
  {
    title: "BharatTech Experience",
    organizer: "SVIET, Chandigarh",
    date: "26/01/2025",
    description:
      "Demonstrated AI and MERN-stack projects at a state-level technical exhibition.",
    tag: "TECH EXHIBITION",
    accent: "bg-brutal-cyan",
  },
  {
    title: "Google Cloud Experience",
    organizer: "Google Cloud",
    date: "01/12/2022",
    description:
      "Completed hands-on cloud engineering tracks covering compute, storage, and container workflows.",
    tag: "CLOUD TRACK",
    accent: "bg-brutal-lime",
  },
  {
    title: "GitHub Hacktoberfest",
    organizer: "GitHub",
    date: "01/12/2021",
    description:
      "Contributed pull requests to open-source repositories during the annual Hacktoberfest event.",
    tag: "OPEN SOURCE",
    accent: "bg-brutal-pink",
  },
];

const Achievements = () => {
  return (
    <section className="mx-auto mt-8 sm:mt-12 mb-10 sm:mb-12 w-full" id="achievements">
      <div className="mb-4 sm:mb-6 flex flex-wrap items-center justify-between gap-2 border-b-3 sm:border-b-4 border-foreground pb-2 sm:pb-3">
        <div>
          <span className="inline-block border-2 border-foreground bg-primary px-2 py-0.5 text-2xs sm:text-xs font-black uppercase text-primary-foreground shadow-brutal-sm">
            EVENTS &amp; PROGRAMS
          </span>
          <h2 className="text-lg sm:text-2xl md:text-3xl font-black uppercase mt-1">
            ACHIEVEMENTS &amp; PARTICIPATION
          </h2>
        </div>
        <span className="text-2xs sm:text-xs md:text-sm font-black uppercase opacity-70">
          [{achievements.length} ENTRIES]
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {achievements.map((item) => (
          <article
            key={item.title}
            className="flex flex-col justify-between border-3 sm:border-4 border-foreground bg-card p-4 sm:p-5 shadow-brutal transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="border-2 border-foreground bg-primary px-2.5 py-0.5 text-2xs font-black uppercase text-primary-foreground shadow-brutal-sm">
                  {item.tag}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-2xs sm:text-xs font-bold text-muted-foreground">
                  <FaCalendarAlt className="h-3 w-3 text-foreground" />
                  {item.date}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <FaTrophy className="h-4 w-4 text-primary shrink-0" />
                <h3 className="text-base sm:text-lg font-black uppercase tracking-tight text-foreground">
                  {item.title}
                </h3>
              </div>

              <p className="mt-1 text-xs font-bold text-foreground/85 uppercase tracking-wide">
                {item.organizer}
              </p>

              <p className="mt-2 text-xs sm:text-sm font-semibold text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
