import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState(i18n.language || 'uz');

  const switchLang = (l) => {
    i18n.changeLanguage(l);
    setLang(l);
    setMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
              </svg>
            </div>
            <span className="text-xl font-bold text-dark">
              Foo<span className="text-primary">di</span>
            </span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-7">
            {['nav.home','nav.menu','nav.services','nav.offers'].map((key) => (
              <a
                key={key}
                href="#"
                className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
              >
                {t(key)}
              </a>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            {/* Language Switch */}
            <div className="flex items-center bg-gray-100 rounded-full p-1">
              <button
                onClick={() => switchLang('uz')}
                className={`px-3 py-1 text-xs font-bold rounded-full transition-all duration-200 ${
                  lang === 'uz'
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                UZ
              </button>
              <button
                onClick={() => switchLang('en')}
                className={`px-3 py-1 text-xs font-bold rounded-full transition-all duration-200 ${
                  lang === 'en'
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                EN
              </button>
            </div>

            {/* Search icon */}
            <button className="hidden md:flex w-9 h-9 items-center justify-center text-gray-500 hover:text-primary transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Order Button */}
            <button className="hidden md:block btn-primary text-sm py-2 px-5">
              {t('nav.orderNow')}
            </button>

            {/* Mobile hamburger */}
            <button
              className="md:hidden w-9 h-9 flex items-center justify-center"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 py-4 flex flex-col gap-4 px-4">
            {['nav.home','nav.menu','nav.services','nav.offers'].map((key) => (
              <a
                key={key}
                href="#"
                className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {t(key)}
              </a>
            ))}
            <button className="btn-primary text-sm py-2 mt-2">
              {t('nav.orderNow')}
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
