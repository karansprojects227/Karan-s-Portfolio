"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Home as HomeIcon, User, Code, ToolCase, Mail } from "lucide-react";

// Original route names and icons are preserved.
const navItems = [
  { name: "Home", href: "/", icon: HomeIcon },
  { name: "Me", href: "/me", icon: User },
  { name: "Projects", href: "/projects", icon: Code },
  { name: "Skills", href: "/skills", icon: ToolCase },
  { name: "Contact", href: "/contact", icon: Mail },
];

function routeIndex(pathname) {
  const index = navItems.findIndex(({ href }) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)
  );
  return index < 0 ? 0 : index;
}

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname() ?? "/";
  const routeSelectedIndex = routeIndex(pathname);
  const [activeIndex, setActiveIndex] = useState(routeSelectedIndex);

  // Keep the highlight in sync after Back/Forward and direct route changes.
  useEffect(() => {
    setActiveIndex(routeSelectedIndex);
  }, [routeSelectedIndex]);

  function navigate(index) {
    // Move the highlight immediately, before the route is loaded.
    setActiveIndex(index);
    if (navItems[index].href !== pathname) {
      router.push(navItems[index].href);
    }
  }

  return (
    <>
      {/* Mobile: fixed bottom dock. CSS is explicit to avoid Tailwind utility issues. */}
      <nav className="portfolio-mobile-dock" aria-label="Mobile primary navigation">
        <div className="portfolio-mobile-track">
          <span
            className="portfolio-mobile-active"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
            aria-hidden="true"
          />
          {navItems.map(({ name, href, icon: Icon }, index) => {
            const selected = activeIndex === index;
            return (
              <button
                key={href}
                type="button"
                className={`portfolio-mobile-item${selected ? " is-active" : ""}`}
                onClick={() => navigate(index)}
                aria-label={name}
                aria-current={selected ? "page" : undefined}
                title={name}
              >
                <Icon size={21} strokeWidth={2} aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </nav>

      {/* Desktop: original right-side vertical navigation, same icons and styling. */}
      <nav className="portfolio-desktop-nav" aria-label="Desktop primary navigation">
        {navItems.map(({ name, href, icon: Icon }, index) => {
          const selected = routeSelectedIndex === index;
          return (
            <button
              key={href}
              type="button"
              onClick={() => navigate(index)}
              aria-label={name}
              aria-current={selected ? "page" : undefined}
              className="relative group focus:outline-none cursor-pointer portfolio-desktop-item"
            >
              <span
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  selected
                    ? "bg-gradient-to-br from-cyan-400 to-purple-500 scale-110 shadow-lg"
                    : "bg-gray-700 group-hover:bg-cyan-500"
                }`}
              >
                <Icon className={`w-5 h-5 ${selected ? "text-white" : "text-gray-300"}`} aria-hidden="true" />
              </span>
              <span className="absolute right-12 top-1/2 -translate-y-1/2 bg-gray-800 text-white text-sm px-3 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 whitespace-nowrap transition-opacity pointer-events-none">
                {name}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
