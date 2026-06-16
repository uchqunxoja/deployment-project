import { useTranslation } from 'react-i18next';

export default function Testimonials() {
  const { t } = useTranslation();

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">

          {/* Chef real photo */}
          <div className="flex-1 relative flex justify-center">
            <div className="relative">
              <div className="w-56 h-72 rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&h=500&fit=crop&auto=format"
                  alt="Chef"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white shadow-lg rounded-full px-5 py-2 whitespace-nowrap border border-gray-100">
                <p className="text-xs text-gray-500 font-medium">👨‍🍳 Bizning Bosh Oshpazimiz</p>
              </div>
              {/* Green accent circle */}
              <div className="absolute -top-3 -right-3 w-14 h-14 bg-primary rounded-full opacity-20"></div>
              <div className="absolute -bottom-3 -left-3 w-10 h-10 bg-primary rounded-full opacity-30"></div>
            </div>
          </div>

          {/* Testimonial Content */}
          <div className="flex-1">
            <p className="section-badge">{t('testimonials.badge')}</p>
            <h2 className="section-title mb-6">{t('testimonials.title')}</h2>

            <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 relative">
              <div className="absolute -top-4 left-6 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                </svg>
              </div>

              <p className="text-gray-600 leading-relaxed text-sm mt-2 italic">
                "{t('testimonials.quote')}"
              </p>

              <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {[
                      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop&auto=format',
                      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&auto=format',
                      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&auto=format',
                    ].map((src, i) => (
                      <div key={i} className="w-9 h-9 rounded-full overflow-hidden border-2 border-white shadow-sm">
                        <img src={src} alt="user" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="font-semibold text-dark text-sm">{t('testimonials.author')}</p>
                    <p className="text-gray-400 text-xs">{t('testimonials.reviewCount')}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  <span className="font-bold text-dark">{t('testimonials.rating')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
