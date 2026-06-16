import { useTranslation } from 'react-i18next';

const FacebookIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
  </svg>
);
const InstagramIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
  </svg>
);
const TwitterIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0022.43.36a9 9 0 01-2.88 1.1A4.52 4.52 0 0016.11 0c-2.5 0-4.52 2.02-4.52 4.52 0 .35.04.7.11 1.03C7.69 5.37 4.07 3.58 1.64.9a4.52 4.52 0 00-.61 2.27c0 1.57.8 2.95 2.01 3.76a4.5 4.5 0 01-2.05-.57v.06c0 2.19 1.56 4.02 3.63 4.43a4.5 4.5 0 01-2.04.08 4.53 4.53 0 004.22 3.14A9.06 9.06 0 010 19.54a12.8 12.8 0 006.92 2.03c8.3 0 12.85-6.88 12.85-12.85 0-.2 0-.39-.01-.58A9.17 9.17 0 0023 3z"/>
  </svg>
);
const YoutubeIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z"/>
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
  </svg>
);

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-white border-t border-gray-100">
      {/* Main footer content */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-1 mb-4">
              <div className="w-7 h-7 bg-primary rounded-md flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
                </svg>
              </div>
              <span className="text-xl font-black text-dark tracking-tight">
                F<span className="text-primary">OOD</span>I
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              {t('footer.desc')}
            </p>
          </div>

          {/* Useful Links */}
          <div>
            <h4 className="font-bold mb-4 text-dark text-sm">{t('footer.usefulLinks')}</h4>
            <ul className="space-y-2.5">
              {['about','events','blog','faq'].map(k => (
                <li key={k}>
                  <a href="#" className="text-gray-500 text-sm hover:text-primary transition-colors">
                    {t(`footer.${k}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Menu */}
          <div>
            <h4 className="font-bold mb-4 text-dark text-sm">{t('footer.mainMenu')}</h4>
            <ul className="space-y-2.5">
              {['nav.home','footer.offers','nav.menu','footer.reservations'].map(k => (
                <li key={k}>
                  <a href="#" className="text-gray-500 text-sm hover:text-primary transition-colors">
                    {t(k)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4 text-dark text-sm">{t('footer.contact')}</h4>
            <ul className="space-y-2.5">
              <li className="text-gray-500 text-sm">example@email.com</li>
              <li className="text-gray-500 text-sm">+64 958 248 966</li>
              <li>
                <a href="#" className="text-gray-500 text-sm hover:text-primary transition-colors">
                  Social media
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Social icons */}
          <div className="flex gap-3">
            {[FacebookIcon, InstagramIcon, TwitterIcon, YoutubeIcon].map((Icon, i) => (
              <button
                key={i}
                className="w-9 h-9 bg-primary text-white rounded-full flex items-center justify-center hover:bg-green-500 transition-colors shadow-sm"
              >
                <Icon />
              </button>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-gray-400 text-xs text-center">
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
}
