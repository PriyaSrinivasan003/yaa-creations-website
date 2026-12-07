import Image from "next/image";
import Link from "next/link";
import { company, services } from "@/lib/site";

const linkClass = "inline-block py-1.5 text-sm text-white/70 transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="shell grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <span className="inline-block rounded-2xl bg-white px-4 py-3">
            <Image src="/logo.png" alt="Yaa Creations" width={900} height={276} className="h-10 w-auto" />
          </span>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">{company.description}</p>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold">Services</h2>
          <ul>
            {services.map((s) => (
              <li key={s.slug}><Link className={linkClass} href={`/services/${s.slug}`}>{s.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold">Company</h2>
          <ul>
            {[["About", "/about"], ["Insights", "/insights"], ["Life at Yaa", "/gallery"], ["Contact", "/contact"], ["Privacy Policy", "/privacy-policy"], ["Terms", "/terms-and-conditions"]].map(([label, href]) => (
              <li key={href}><Link className={linkClass} href={href}>{label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold">Connect</h2>
          <ul>
            <li><a className={linkClass} href={`tel:${company.phone.replace(/\s/g, "")}`}>{company.phone}</a></li>
            <li><a className={linkClass} href={`mailto:${company.email}`}>{company.email}</a></li>
            <li><a className={linkClass} href={`mailto:${company.hrEmail}`}>Careers: {company.hrEmail}</a></li>
            {company.social.map((s) => (
              <li key={s.href}><a className={linkClass} href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="shell flex flex-wrap justify-between gap-2 border-t border-white/10 py-6 text-xs text-white/60">
        <p>© 2026 {company.name}. All rights reserved.</p>
        <p>{company.tagline}</p>
      </div>
    </footer>
  );
}
