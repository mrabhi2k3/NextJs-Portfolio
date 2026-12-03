import Link from "next/link";
import { FaBtc, FaCoffee, FaPaypal, FaRupeeSign } from "react-icons/fa";
import { RiTelegramLine } from "react-icons/ri";
import { SiGithubsponsors } from "react-icons/si";

const primarySponsors = [
  {
    title: "GitHub Sponsors",
    description: "Recurring or one-time sponsorship",
    href: "https://github.com/sponsors/MrAbhi2k3",
    Icon: SiGithubsponsors,
    bg: "bg-brutal-pink",
  },
  {
    title: "UPI",
    description: "Instant Indian local support",
    href: "https://sponsorsde.vercel.app/upi",
    Icon: FaRupeeSign,
    bg: "bg-brutal-lime",
  },
  {
    title: "PayPal",
    description: "International USD/EUR support",
    href: "https://sponsorsde.vercel.app/paypal",
    Icon: FaPaypal,
    bg: "bg-brutal-cyan",
  },
];

const secondarySponsors = [
  {
    title: "Ko-fi",
    href: "https://ko-fi.com/MrAbhi2k3",
    Icon: FaCoffee,
  },
  {
    title: "Crypto",
    href: "https://sponsorsde.vercel.app/crypto",
    Icon: FaBtc,
  },
  {
    title: "Telegram Stars",
    href: "https://t.me/DonateXRobot",
    Icon: RiTelegramLine,
  },
];

const Donate = () => {
  return (
    <section className="mx-auto mt-8 sm:mt-10 mb-8 w-full" id="sponsors">
      <div className="border-2 sm:border-3 border-foreground bg-card p-4 sm:p-6 shadow-brutal-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-foreground/20 pb-3">
          <div>
            <h2 className="text-base sm:text-xl font-black uppercase tracking-tight">
              SUPPORT INDEPENDENT DEVELOPMENT
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-muted-foreground mt-0.5">
              Optional backing for open-source tools, APIs, and maintenance.
            </p>
          </div>
          <span className="border border-foreground bg-muted px-2 py-0.5 text-2xs font-mono font-bold uppercase text-foreground">
            OPTIONAL
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {primarySponsors.map(({ title, description, href, Icon }) => (
            <Link
              key={title}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 border-2 border-foreground bg-background p-3 shadow-brutal-sm transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-foreground bg-primary text-primary-foreground">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs sm:text-sm font-black uppercase tracking-tight text-foreground group-hover:underline">
                  {title}
                </h3>
                <p className="text-2xs sm:text-xs font-semibold text-muted-foreground truncate">
                  {description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-foreground/15 flex flex-wrap items-center gap-2">
          <span className="text-2xs font-mono font-bold uppercase text-muted-foreground mr-1">
            OTHER OPTIONS:
          </span>
          {secondarySponsors.map(({ title, href, Icon }) => (
            <Link
              key={title}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-foreground bg-muted px-2.5 py-1 text-2xs font-black uppercase text-foreground transition hover:bg-primary hover:text-primary-foreground"
            >
              <Icon className="h-3 w-3" />
              <span>{title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Donate;
