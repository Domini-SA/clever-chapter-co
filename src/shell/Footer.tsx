import { BRAND, CONTACT, footer } from '@/shared/content';
import { container } from '@/shared/design-system';
import { Link } from '@/shared/router';

/** Rodapé (06/07): verde-900, marca, aviso de produto digital, links legais, acesso e e-mail. */
export function Footer() {
  return (
    <footer className="relative bg-bg-deep">
      <div className={`${container} pt-12 pb-10`}>
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-12">
          <div>
            <p className="display text-body-l">{BRAND}</p>
            <p className="mt-2 max-w-[24rem] text-body text-text-soft-on-green">{footer.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-col md:flex-row md:flex-wrap md:gap-x-7">
              {footer.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-flex min-h-11 items-center text-body underline underline-offset-4 hover:decoration-2"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${CONTACT}`}
                  className="inline-flex min-h-11 items-center text-body underline underline-offset-4 hover:decoration-2"
                >
                  {CONTACT}
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <p className="mt-8 border-t border-text-soft pt-6 text-body text-text-soft-on-green">{footer.bottom}</p>
      </div>
    </footer>
  );
}
