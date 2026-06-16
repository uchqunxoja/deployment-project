import { useTranslation } from 'react-i18next';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="pt-24 pb-16 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-6">

          {/* Left Content */}
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></span>
              <span className="text-orange-600 text-xs font-semibold">{t('hero.badge')}</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-dark mb-5">
              {t('hero.title')}{' '}
              <span className="text-primary">{t('hero.titleHighlight')}</span>
              {t('hero.titleEnd') && <> {t('hero.titleEnd')}</>}
            </h1>

            <p className="text-gray-500 text-base md:text-lg leading-relaxed mb-8 max-w-md mx-auto md:mx-0">
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row items-center md:items-start gap-4">
              <button className="btn-primary flex items-center gap-2 text-base px-8 py-3.5">
                {t('hero.orderNow')}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <button className="flex items-center gap-3 group">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-green-200 group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
                <span className="text-gray-600 font-medium">{t('hero.watchVideo')}</span>
              </button>
            </div>
          </div>

          {/* Right — real food photo */}
          <div className="flex-1 relative flex items-center justify-center">
            {/* Green blob background */}
            <div className="absolute w-72 h-72 md:w-96 md:h-96 bg-primary rounded-full opacity-10"></div>

            {/* Main circular food image */}
            <div className="relative z-10 w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-8 border-white shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=600&fit=crop&auto=format"
                alt="Delicious food"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating card — orders */}
            <div className="absolute top-4 -left-2 md:-left-6 bg-white shadow-xl rounded-2xl px-4 py-3 flex items-center gap-3 z-20" style={{animation:'bounce 3s infinite'}}>
              <div className="w-10 h-10 rounded-xl overflow-hidden shadow">
                <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=80&h=80&fit=crop&auto=format" className="w-full h-full object-cover" alt="food"/>
              </div>
              <div>
                <p className="text-xs text-gray-400">Bugun buyurtmalar</p>
                <p className="font-bold text-dark text-sm">+124</p>
              </div>
            </div>

            {/* Floating card — rating */}
            <div className="absolute bottom-4 -right-2 md:-right-6 bg-white shadow-xl rounded-2xl px-4 py-3 flex items-center gap-3 z-20">
              <div className="w-10 h-10 rounded-xl overflow-hidden shadow">
                <img src="https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=80&h=80&fit=crop&auto=format" className="w-full h-full object-cover" alt="food"/>
              </div>
              <div>
                <p className="text-xs text-gray-400">Reyting</p>
                <p className="font-bold text-dark text-sm">⭐ 4.9 / 5.0</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
