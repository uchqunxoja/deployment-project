import { useTranslation } from 'react-i18next';

const categories = [
  {
    img: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=200&h=200&fit=crop&auto=format',
    key: 'mainDish',
    countKey: 'mainDishCount',
    bg: 'bg-orange-50',
  },
  {
    img: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=200&h=200&fit=crop&auto=format',
    key: 'breakfast',
    countKey: 'breakfastCount',
    bg: 'bg-blue-50',
  },
  {
    img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=200&h=200&fit=crop&auto=format',
    key: 'dessert',
    countKey: 'dessertCount',
    bg: 'bg-pink-50',
  },
  {
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&h=200&fit=crop&auto=format',
    key: 'browseAll',
    countKey: 'browseAllCount',
    bg: 'bg-green-50',
  },
];

export default function Categories() {
  const { t } = useTranslation();

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="text-center mb-10">
          <p className="section-badge">Mijozlar Tanlovi</p>
          <h2 className="section-title">{t('categories.title')}</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat) => (
            <div
              key={cat.key}
              className={`${cat.bg} rounded-2xl p-5 text-center cursor-pointer card-hover border border-transparent hover:border-primary group`}
            >
              <div className="w-20 h-20 mx-auto mb-3 rounded-full overflow-hidden shadow-md group-hover:scale-110 transition-transform duration-300">
                <img
                  src={cat.img}
                  alt={t(`categories.${cat.key}`)}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-bold text-dark text-sm md:text-base">{t(`categories.${cat.key}`)}</h3>
              <p className="text-gray-400 text-xs mt-1">{t(`categories.${cat.countKey}`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
