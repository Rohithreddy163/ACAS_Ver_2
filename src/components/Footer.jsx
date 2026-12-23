import Img from './Img.jsx';
import { BUSINESS, tel } from '../config.js';

const link = 'transition-colors duration-150 hover:text-ink';

export default function Footer() {
  return (
    <footer className="border-t border-line text-sm text-muted">
      <div className="container-site flex flex-col gap-10 py-14 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <Img name="logo-light" alt={BUSINESS.name} className="h-10 w-auto" />
          <p className="meta mt-5">{BUSINESS.rec} · Since 1971</p>
        </div>

        <address className="grid gap-x-16 gap-y-6 not-italic sm:grid-cols-3">
          <div>
            <p className="meta">Email</p>
            <a href={`mailto:${BUSINESS.email}`} className={`mt-2 block break-all text-ink ${link} hover:text-brand-500`}>
              {BUSINESS.email}
            </a>
          </div>
          <div>
            <p className="meta">Phone</p>
            <div className="mt-2 flex flex-col tabular-nums">
              <a href={tel(BUSINESS.phonePrimary)} className={`text-ink ${link} hover:text-brand-500`}>
                {BUSINESS.phonePrimary}
              </a>
              <a href={tel(BUSINESS.phoneSecondary)} className={link}>
                {BUSINESS.phoneSecondary}
              </a>
            </div>
          </div>
          <div>
            <p className="meta">Visit</p>
            <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className={`mt-2 block ${link}`}>
              {BUSINESS.street}
              <br />
              {BUSINESS.suburb}
            </a>
          </div>
        </address>
      </div>
      <div className="border-t border-line">
        <p className="container-site py-6 text-xs">© 2026 {BUSINESS.name}</p>
      </div>
    </footer>
  );
}
