import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import heroBanner from '@/assets/hero-banner.jpg';

const HeroSection = () => {
  return (
    <section className="relative min-h-[80vh] md:min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBanner}
          alt="Кыргызские национальные орнаменты"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl animate-slide-up">
          <div className="inline-block mb-4 md:mb-6">
            <span className="font-body text-sm md:text-base text-gold uppercase tracking-[0.2em]">
              Традиции • Мастерство • Стиль
            </span>
          </div>
          
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-cream leading-tight mb-6">
            Кыргызская национальная одежда
          </h1>
          
          <p className="font-body text-base md:text-lg text-cream/90 leading-relaxed mb-8 max-w-lg">
            Откройте для себя красоту кыргызских традиций в каждом изделии. 
            Ручная работа мастеров, аутентичные орнаменты, премиальные материалы.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/catalog"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold text-earth font-heading font-semibold text-base rounded-md hover:bg-gold/90 transition-all duration-300 hover:gap-4"
            >
              Смотреть каталог
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative element */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default HeroSection;
