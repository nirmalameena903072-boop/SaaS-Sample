import { ArrowUpRight, Github, Linkedin, Twitter } from 'lucide-react'
import { Logo } from './Logo'
import { FOOTER_COLUMNS } from '../data/site'

const SOCIALS = [
  { label: 'Kinetix on X', href: 'https://x.com', icon: Twitter },
  { label: 'Kinetix on LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
  { label: 'Kinetix on GitHub', href: 'https://github.com', icon: Github },
]

export function Footer() {
  return (
    <footer id="status" className="border-t border-line bg-cream-50/70">
      <div className="shell pb-8 pt-14 sm:pt-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,2fr)] lg:gap-16">
          {/* Brand column */}
          <div>
            <Logo />
            <p className="mt-4 max-w-[30ch] text-[12.5px] leading-relaxed text-ink-muted">
              The finance operating layer for modern teams. Reconciliation, spend controls, and
              audit trails in one workspace.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2F6B4F] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2F6B4F]" />
              </span>
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-ink">
                All Systems Operational
              </span>
            </div>

            <div className="mt-6 flex items-center gap-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  className="grid h-8 w-8 place-items-center rounded-full border border-line bg-white text-ink-muted transition-colors hover:border-ink/25 hover:text-ink"
                >
                  <social.icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Sitemap */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {FOOTER_COLUMNS.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-ink">
                  {column.title}
                </h2>
                <ul className="mt-3.5 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      <a
                        href={link.href}
                        className="group inline-flex items-center gap-1 text-[12px] text-ink-muted transition-colors hover:text-ink"
                      >
                        {link.label}
                        {link.href.startsWith('mailto:') && (
                          <ArrowUpRight className="h-2.5 w-2.5 opacity-0 transition-opacity group-hover:opacity-60" />
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-ink-muted/80">
            © {new Date().getFullYear()} Kinetix Systems, Inc. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="mailto:security@kinetix.io?subject=SOC%202%20request"
              className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink-muted/70 transition-colors hover:text-ink"
            >
              SOC 2 Type II
            </a>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink-muted/70">
              GDPR ready
            </span>
            <a
              href="#top"
              className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink-muted/70 transition-colors hover:text-ink"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
