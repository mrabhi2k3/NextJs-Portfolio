import React from "react";

const tickerText =
  "ABHISHEK KUMAR // FULL STACK, FLUTTER & BACKEND DEVELOPER // NEXT.JS & TYPESCRIPT // PYTHON & FASTAPI // LINUX SYSTEMS // ";

const Header = () => {
  return (
    <aside
      id="top"
      aria-label="Technical Identity"
      className="relative z-40 w-full overflow-hidden border-b-2 sm:border-b-4 border-foreground bg-foreground text-background font-black"
    >
      <div className="animate-ticker py-1.5 text-xs sm:text-sm tracking-wider uppercase whitespace-nowrap">
        <span className="px-2">{tickerText}</span>
        <span className="px-2" aria-hidden="true">
          {tickerText}
        </span>
      </div>
    </aside>
  );
};

export default Header;
