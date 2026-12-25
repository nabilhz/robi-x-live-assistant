import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { NAV_ITEMS } from "./site-content";

export default function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header
      data-ocid="site.nav"
      className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6">
        <Link
          to="/"
          data-ocid="site.nav.wordmark"
          className="shrink-0 whitespace-nowrap font-display text-xl font-bold uppercase tracking-tight text-foreground transition-smooth hover:text-primary"
          onClick={() => setOpen(false)}
        >
          ROBI-X
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              data-ocid={`site.nav.link.${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              activeOptions={{ exact: item.path === "/" }}
              className="group relative px-3 py-2 text-[17px] font-semibold text-muted-foreground transition-smooth hover:text-foreground"
              activeProps={{ className: "text-primary" }}
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-3 -bottom-px h-0.5 origin-left scale-x-0 bg-gradient-hairline transition-transform duration-300 group-hover:scale-x-100 group-[.text-primary]:scale-x-100"
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/get-started"
            data-ocid="site.nav.get_started_button"
            className="hidden h-10 items-center rounded-md bg-primary px-5 text-sm font-semibold uppercase tracking-wide text-primary-foreground transition-smooth hover:brightness-110 sm:inline-flex"
          >
            Get Started
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-mobile-menu"
            data-ocid="site.nav.menu_toggle"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground transition-smooth hover:border-accent hover:text-accent lg:hidden"
          >
            {open ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="site-mobile-menu"
          data-ocid="site.nav.mobile_panel"
          className="border-t border-border bg-deep lg:hidden"
        >
          <nav aria-label="Mobile" className="mx-auto max-w-7xl px-6 py-4">
            <ul className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    data-ocid={`site.nav.mobile_link.${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                    activeOptions={{ exact: item.path === "/" }}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block border-b border-border/60 py-3 text-[17px] font-semibold text-muted-foreground transition-smooth hover:text-foreground",
                    )}
                    activeProps={{ className: "text-primary" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to="/get-started"
              onClick={() => setOpen(false)}
              data-ocid="site.nav.mobile_get_started_button"
              className="mt-4 flex h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold uppercase tracking-wide text-primary-foreground transition-smooth hover:brightness-110"
            >
              Get Started
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
