import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import { siteInfo } from "@/utils/site-info";
import { primaryNav } from "./nav-links";
import { WaveEdge } from "./wave-edge";

const socials = [
  { label: "Facebook", href: siteInfo.social.facebook },
  { label: "Instagram", href: siteInfo.social.instagram },
  { label: "TikTok", href: siteInfo.social.tiktok },
];

const linkClass =
  "link-underline outline-none focus-visible:ring-2 focus-visible:ring-clay";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const { contact, company } = siteInfo;

  return (
    <footer className="relative z-[1] mt-auto bg-pine font-site text-paper">
      {/* The surface laps over the end of the page above. */}
      <WaveEdge className="absolute inset-x-0 bottom-[calc(100%-1px)] h-[clamp(1.25rem,3.5vw,3.25rem)] text-pine" />

      <div className="container-page grid gap-x-8 gap-y-14 pt-14 pb-16 sm:pt-20 md:grid-cols-2 lg:grid-cols-12 lg:pb-24">
        <div className="md:col-span-2 lg:col-span-6">
          <p className="display text-6xl sm:text-7xl lg:text-8xl">
            Craft, <em className="block">taught properly.</em>
          </p>
          <p className="mt-6 max-w-xs text-[0.9375rem] leading-relaxed text-paper/70">
            {company.tagline}
          </p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <ul className="space-y-1.5 font-display text-3xl leading-tight">
            {primaryNav.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/admission" className={`${linkClass} italic`}>
                Start an application
              </Link>
            </li>
          </ul>
        </nav>

        <div className="space-y-8 text-[0.9375rem] lg:col-span-3">
          <address className="space-y-2 not-italic">
            <p>{contact.address}</p>
            <p className="text-paper/70">{contact.officeHours}</p>
            <p className="pt-3">
              <a
                href={`tel:${contact.phone.replace(/\s/g, "")}`}
                className={linkClass}
              >
                {contact.phone}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${contact.email}`}
                className={`${linkClass} break-all`}
              >
                {contact.email}
              </a>
            </p>
          </address>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {socials.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 outline-none focus-visible:ring-2 focus-visible:ring-clay"
                >
                  <span className="link-underline group-hover:bg-size-[100%_1px]">
                    {label}
                  </span>
                  <ArrowUpRightIcon
                    aria-hidden
                    weight="light"
                    className="size-3.5 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* The name across the full width, sinking into the bottom edge. */}
      <div className="container-page overflow-hidden">
        <p
          aria-hidden
          className="pointer-events-none -mb-[0.12em] font-display text-[min(23.6vw,21.5rem)] leading-[0.86] tracking-[-0.04em] whitespace-nowrap text-clay select-none"
        >
          Brew &amp; Bake
        </p>
      </div>

      <div className="relative border-t border-white/15 bg-pine">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-paper/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {company.shortName}. All rights reserved.
          </p>
          <p>
            PAN {company.panNo} · Reg. {company.registrationNo}
          </p>
        </div>
      </div>
    </footer>
  );
}
