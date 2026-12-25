import { CONTACT_EMAIL, FOOTER_CREDIT, FOOTER_LINKS } from "./site-content";

export default function SiteFooter() {
  return (
    <footer
      data-ocid="site.footer"
      className="border-t border-border bg-deep text-foreground"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-muted-foreground">{FOOTER_CREDIT}</p>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid={`site.footer.link.${link.label.replace(/\./g, "-")}`}
                  className="text-sm text-muted-foreground transition-smooth hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            data-ocid="site.footer.email_link"
            className="text-sm font-medium text-foreground transition-smooth hover:text-primary"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    </footer>
  );
}
