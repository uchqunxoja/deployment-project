import './i18n';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import SpecialDishes from './components/SpecialDishes';
import Testimonials from './components/Testimonials';
import Services from './components/Services';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <SpecialDishes />
        <Testimonials />
        <Services />
      </main>
      <Footer />
    </div>
  );
}
