import { useTranslation } from 'react-i18next';
import { useState } from 'react';

const dishes = [
  {
    nameKey: 'fattoush',
    descKey: 'fattoushDesc',
    price: '₩24.00',
    rating: '4.9',
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop&auto=format',
  },
  {
    nameKey: 'vegetable',
    descKey: 'vegetableDesc',
    price: '₩25.50',
    rating: '4.8',
    img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop&auto=format',
  },
  {
    nameKey: 'eggVeg',
    descKey: 'eggVegDesc',
    price: '₩23.00',
    rating: '4.5',
    img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop&auto=format',
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-3.5 h-3.5 ${parseFloat(rating) >= star ? 'text-yellow-400' : 'text-gray-200'}`}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
      <span className="text-xs text-gray-500 ml-1">{rating}</span>
    </div>
  );
}

export default function SpecialDishes() {
  const { t } = useTranslation();
  const [wishlist, setWishlist] = useState([]);

  const toggleWish = (i) => {
    setWishlist(prev =>
      prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]
    );
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="section-badge">{t('dishes.special')}</p>
            <h2 className="section-title">
              {t('dishes.title')}{' '}
              <span className="text-primary">{t('dishes.titleHighlight')}</span>
            </h2>
          </div>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-primary hover:text-primary transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-green-500 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {dishes.map((dish, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-md overflow-hidden card-hover border border-gray-100">
              {/* Real image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={dish.img}
                  alt={t(`dishes.${dish.nameKey}`)}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <button
                  onClick={() => toggleWish(i)}
                  className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
                >
                  <svg
                    className={`w-4 h-4 ${wishlist.includes(i) ? 'text-red-500 fill-red-500' : 'text-gray-400'}`}
                    fill={wishlist.includes(i) ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>

              <div className="p-4">
                <h3 className="font-bold text-dark mb-1">{t(`dishes.${dish.nameKey}`)}</h3>
                <p className="text-gray-400 text-xs mb-3">{t(`dishes.${dish.descKey}`)}</p>
                <div className="flex items-center justify-between">
                  <StarRating rating={dish.rating} />
                  <span className="font-bold text-dark">{dish.price}</span>
                </div>
                <button className="w-full mt-3 btn-primary text-sm py-2 flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  {t('dishes.addToCart')}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
