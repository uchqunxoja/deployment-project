import { useTranslation } from 'react-i18next';

const CateringIcon = () => (
  <svg className="w-10 h-10" fill="none" stroke="#39db4a" strokeWidth="1.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
    <circle cx="12" cy="12" r="10"/>
    <path strokeLinecap="round" d="M8 12h8"/>
    <path strokeLinecap="round" d="M5 19c0-3.87 3.13-7 7-7s7 3.13 7 7"/>
    <path strokeLinecap="round" d="M12 3v2M12 19v2M3 12h2M19 12h2"/>
  </svg>
);

const DeliveryIcon = () => (
  <svg className="w-10 h-10" fill="none" stroke="#39db4a" strokeWidth="1.5" viewBox="0 0 24 24">
    <circle cx="5.5" cy="17.5" r="2.5"/>
    <circle cx="17.5" cy="17.5" r="2.5"/>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 17.5H13V5H3v12.5M13 7h4l3 5v5.5h-3"/>
  </svg>
);

const OnlineOrderIcon = () => (
  <svg className="w-10 h-10" fill="none" stroke="#39db4a" strokeWidth="1.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
  </svg>
);

const GiftIcon = () => (
  <svg className="w-10 h-10" fill="none" stroke="#39db4a" strokeWidth="1.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M20 12v10H4V12M22 7H2v5h20V7zM12 22V7M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z"/>
  </svg>
);

const services = [
  { Icon: CateringIcon, key: 'catering', descKey: 'cateringDesc' },
  { Icon: DeliveryIcon, key: 'fastDelivery', descKey: 'fastDeliveryDesc' },
  { Icon: OnlineOrderIcon, key: 'onlineOrder', descKey: 'onlineOrderDesc' },
  { Icon: GiftIcon, key: 'giftCards', descKey: 'giftCardsDesc' },
];

export default function Services() {
  const { t } = useTranslation();

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-start gap-12">

          {/* Left text */}
          <div className="flex-1">
            <p className="section-badge">{t('services.badge')}</p>
            <h2 className="section-title mb-4">
              {t('services.title')}{' '}
              <span className="text-primary">{t('services.titleHighlight')}</span>
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-sm">
              {t('services.desc')}
            </p>
            <button className="btn-primary">{t('services.explore')}</button>
          </div>

          {/* Right services grid — icon cards like screenshot */}
          <div className="flex-1">
            <div className="grid grid-cols-2 gap-4">
              {services.map(({ Icon, key, descKey }) => (
                <div
                  key={key}
                  className="bg-white border border-gray-100 rounded-2xl p-5 text-center card-hover cursor-pointer shadow-sm hover:border-primary"
                >
                  <div className="flex justify-center mb-3">
                    <Icon />
                  </div>
                  <h3 className="font-bold text-dark text-xs uppercase tracking-wide mb-1">
                    {t(`services.${key}`)}
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    {t(`services.${descKey}`)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
