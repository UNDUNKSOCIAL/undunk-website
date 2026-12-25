import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { CopyrightYear } from "@/components/layout/CopyrightYear";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4 lg:col-span-1">
            <BrandLogo size="md" />
            <p className="text-sm leading-relaxed text-text-secondary">
              {siteConfig.description}
            </p>
            <p className="text-xs font-medium text-accent-2">
              {siteConfig.availability}
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-text-secondary">
              {siteConfig.navLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
              Services
            </h3>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <Link href="/services?track=product" className="transition-colors hover:text-accent">
                  Digital Product Development
                </Link>
              </li>
              <li>
                <Link href="/services?track=marketing" className="transition-colors hover:text-accent">
                  Marketing &amp; Advertising
                </Link>
              </li>
              <li>
                <Link href="/connect?need=saas" className="transition-colors hover:text-accent">
                  SaaS &amp; AI Platforms
                </Link>
              </li>
              <li>
                <Link href="/connect?need=full-growth" className="transition-colors hover:text-accent">
                  Full Product + Growth
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
              Connect
            </h3>
            <div className="space-y-3 text-sm text-text-secondary">
              <div className="space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                  UNDUNK SUPPORT
                </p>
                <a
                  href={`mailto:${siteConfig.contact.supportEmail}`}
                  className="flex items-center gap-2 font-medium text-text-primary transition-colors hover:text-accent"
                >
                  <Mail className="h-4 w-4 text-accent" />
                  {siteConfig.contact.supportEmail}
                </a>
              </div>
              <a
                href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-accent"
              >
                <MessageCircle className="h-4 w-4 text-accent-2" />
                WhatsApp Direct
              </a>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              {[
                { label: "GitHub", href: siteConfig.socials.github },
                { label: "LinkedIn", href: siteConfig.socials.linkedin },
                { label: "X / Twitter", href: siteConfig.socials.x },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-elevated px-2.5 py-1 text-xs font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                >
                  {social.label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-text-muted sm:flex-row sm:items-center">
          <p>
            © <CopyrightYear /> {siteConfig.legalName}. All rights reserved.
          </p>
          <p>{siteConfig.contact.location}</p>
        </div>
      </div>
    </footer>
  );
}
