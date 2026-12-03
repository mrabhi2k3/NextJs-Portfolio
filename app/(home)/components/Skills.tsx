import {
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiPython,
  SiReact,
  SiSupabase,
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiFlutter,
  SiDart,
  SiDjango,
  SiFlask,
  SiFastapi,
  SiCplusplus,
  SiGo,
  SiSqlite,
  SiRedis,
  SiDocker,
  SiSelenium,
  SiPuppeteer,
  SiLinux,
  SiTailwindcss,
  SiExpress,
  SiGit,
} from "react-icons/si";
import { RiFirebaseFill } from "react-icons/ri";
import { FaJava, FaAws, FaDatabase } from "react-icons/fa";
import { TbApi } from "react-icons/tb";

const skillCategories = [
  {
    category: "Programming Languages",
    badge: "bg-brutal-yellow",
    items: [
      { text: "Java", Icon: FaJava },
      { text: "JavaScript (ES6+)", Icon: SiJavascript },
      { text: "TypeScript", Icon: SiTypescript },
      { text: "Python", Icon: SiPython },
      { text: "Dart", Icon: SiDart },
      { text: "C / C++", Icon: SiCplusplus },
      { text: "Go", Icon: SiGo },
    ],
  },
  {
    category: "Frontend",
    badge: "bg-brutal-cyan",
    items: [
      { text: "React", Icon: SiReact },
      { text: "Next.js", Icon: SiNextdotjs },
      { text: "Tailwind CSS", Icon: SiTailwindcss },
      { text: "Flutter", Icon: SiFlutter },
    ],
  },
  {
    category: "Backend",
    badge: "bg-brutal-lime",
    items: [
      { text: "Node.js", Icon: SiNodedotjs },
      { text: "Express.js", Icon: SiExpress },
      { text: "FastAPI", Icon: SiFastapi },
      { text: "Django", Icon: SiDjango },
      { text: "Flask", Icon: SiFlask },
      { text: "REST APIs", Icon: TbApi },
    ],
  },
  {
    category: "Databases & Cloud",
    badge: "bg-brutal-pink",
    items: [
      { text: "MongoDB", Icon: SiMongodb },
      { text: "MySQL", Icon: SiMysql },
      { text: "SQLite", Icon: SiSqlite },
      { text: "Redis", Icon: SiRedis },
      { text: "Supabase", Icon: SiSupabase },
      { text: "Firebase", Icon: RiFirebaseFill },
      { text: "AWS", Icon: FaAws },
      { text: "Oracle Cloud", Icon: FaDatabase },
    ],
  },
  {
    category: "DevOps, Linux & Automation",
    badge: "bg-brutal-orange",
    items: [
      { text: "Docker", Icon: SiDocker },
      { text: "Linux", Icon: SiLinux },
      { text: "Git", Icon: SiGit },
      { text: "Selenium", Icon: SiSelenium },
      { text: "Puppeteer", Icon: SiPuppeteer },
    ],
  },
];

const totalSkills = skillCategories.reduce((acc, g) => acc + g.items.length, 0);

const Skills = () => {
  return (
    <section className="mx-auto mt-8 sm:mt-12 mb-10 sm:mb-12 w-full" id="skills">
      <div className="mb-4 sm:mb-6 flex flex-wrap items-center justify-between gap-2 border-b-3 sm:border-b-4 border-foreground pb-2 sm:pb-3">
        <div>
          <span className="inline-block border-2 border-foreground bg-primary px-2 py-0.5 text-2xs sm:text-xs font-black uppercase text-primary-foreground shadow-brutal-sm">
            CAPABILITIES
          </span>
          <h2 className="text-lg sm:text-2xl md:text-3xl font-black uppercase mt-1">
            TECH STACK &amp; SKILLS
          </h2>
        </div>
        <span className="text-2xs sm:text-xs md:text-sm font-black uppercase opacity-70">
          [{totalSkills} TECHNOLOGIES IN {skillCategories.length} DOMAINS]
        </span>
      </div>

      <div className="space-y-4 sm:space-y-5">
        {skillCategories.map((group) => (
          <div
            key={group.category}
            className="border-3 sm:border-4 border-foreground bg-card p-4 sm:p-5 shadow-brutal"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="border-2 border-foreground bg-primary px-2.5 py-0.5 text-2xs sm:text-xs font-black uppercase text-primary-foreground shadow-brutal-sm">
                {group.category}
              </span>
              <span className="text-2xs font-mono font-bold text-muted-foreground">
                ({group.items.length})
              </span>
            </div>

            <div className="flex flex-wrap gap-2 sm:gap-2.5">
              {group.items.map(({ text, Icon }) => (
                <div
                  key={text}
                  className="inline-flex items-center gap-2 border-2 border-foreground bg-background px-3 py-1.5 shadow-brutal-sm transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal"
                >
                  <Icon className="h-4 w-4 text-foreground shrink-0" />
                  <span className="text-xs sm:text-sm font-black tracking-tight text-foreground whitespace-nowrap">
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
