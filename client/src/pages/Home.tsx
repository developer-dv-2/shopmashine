import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { SearchBar } from '@/components/SearchBar';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { ContactForm } from '@/components/ContactForm';
import { useState, useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { type Category } from '@shared/schema';
import { useTranslation } from 'react-i18next';
import { Phone } from 'lucide-react';
import { SiInstagram, SiTelegram } from 'react-icons/si';
import logoUrl from '@/assets/logo.png';
import { PHONE_NUMBER_DISPLAY } from '@/lib/constants';

export default function Home() {
  const { t, i18n } = useTranslation();
  const isRussian = i18n.language === 'ru';
  const [contactFormOpen, setContactFormOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const { data: categories, isLoading } = useQuery<Category[]>({
    queryKey: ['/api/categories'],
  });

  // Parallax effect for background shapes
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const shapes = hero.querySelectorAll('.parallax-element');
    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      if (!shapes.length) return;
      
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const xPercent = (clientX / innerWidth - 0.5) * 2;
      const yPercent = (clientY / innerHeight - 0.5) * 2;

      animationFrameId = requestAnimationFrame(() => {
        shapes.forEach((shape, index) => {
          const factor = (index + 1) * 0.02;
          const x = xPercent * 20 * factor;
          const y = yPercent * 20 * factor;
          (shape as HTMLElement).style.transform = `translate(${x}px, ${y}px)`;
        });
      });
    };

    const handleScroll = () => {
      if (!shapes.length) return;
      
      const scrollY = window.scrollY;
      const maxScroll = 300;
      const scrollPercent = Math.min(scrollY / maxScroll, 1);

      animationFrameId = requestAnimationFrame(() => {
        shapes.forEach((shape, index) => {
          const factor = (index + 1) * 0.1;
          const y = scrollPercent * 50 * factor;
          const currentTransform = (shape as HTMLElement).style.transform || '';
          const transformMatch = currentTransform.match(/translate\(([^,]+),\s*([^)]+)\)/);
          const currentX = transformMatch ? transformMatch[1] : '0px';
          (shape as HTMLElement).style.transform = `translate(${currentX}, ${y}px)`;
        });
      });
    };

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!prefersReducedMotion) {
      document.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('scroll', handleScroll);
    }

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleSearch = (query: string) => {
    // Navigate to catalog with search query
    window.location.href = `/catalog?search=${encodeURIComponent(query)}`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">{t('loading')}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <img src={logoUrl} alt="FARIDUN" className="h-12 md:h-16 w-auto cursor-pointer" />
              </Link>
              <div className="hidden md:block text-sm text-muted-foreground">
                {t('industrialEquipment')}
              </div>
            </div>
            
            <div className="hidden md:block">
              <SearchBar onSearch={handleSearch} />
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="hidden md:block">
                <LanguageSwitcher />
              </div>
              <div className="hidden md:flex items-center text-sm">
                <Phone className="h-4 w-4 mr-2 icon-menu-blink" />
                <span className="phone-menu-blink">{PHONE_NUMBER_DISPLAY}</span>
              </div>
              
              {/* Mobile menu button */}
              <button
                className="md:hidden p-2 rounded-md hover:bg-gray-100"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                data-testid="mobile-menu-button"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {mobileMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black bg-opacity-50" onClick={() => setMobileMenuOpen(false)} />
      )}

      {/* Navigation */}
      <nav className="bg-card border-b relative z-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hidden md:flex items-center justify-center space-x-8 h-14 fade-in">
            <Link href="/" className="text-sm font-medium hover:text-primary whitespace-nowrap transition-all duration-300 hover:scale-105">
              {t('home')}
            </Link>
            <Link href="/catalog" className="text-sm font-medium hover:text-primary whitespace-nowrap transition-all duration-300 hover:scale-105">
              {t('catalog')}
            </Link>
            <a href="#" className="text-sm font-medium hover:text-primary whitespace-nowrap transition-all duration-300 hover:scale-105">
              {t('woodworking')}
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary whitespace-nowrap transition-all duration-300 hover:scale-105">
              {t('metalworking')}
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary whitespace-nowrap transition-all duration-300 hover:scale-105">
              {t('foamDecoration')}
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary whitespace-nowrap transition-all duration-300 hover:scale-105">
              {t('about')}
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary whitespace-nowrap transition-all duration-300 hover:scale-105">
              {t('contacts')}
            </a>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`md:hidden fixed top-0 right-0 h-full w-80 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out ${
        mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <img src={logoUrl} alt="FARIDUN" className="h-10 w-auto" />
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-md hover:bg-gray-100"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="space-y-4">
            <SearchBar onSearch={handleSearch} />
            
            <div className="space-y-4 pt-4">
              <Link 
                href="/" 
                className="block py-3 px-4 text-lg font-medium hover:text-primary hover:bg-gray-50 rounded-lg transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('home')}
              </Link>
              <Link 
                href="/catalog" 
                className="block py-3 px-4 text-lg font-medium hover:text-primary hover:bg-gray-50 rounded-lg transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('catalog')}
              </Link>
              <a 
                href="#" 
                className="block py-3 px-4 text-lg font-medium hover:text-primary hover:bg-gray-50 rounded-lg transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('woodworking')}
              </a>
              <a 
                href="#" 
                className="block py-3 px-4 text-lg font-medium hover:text-primary hover:bg-gray-50 rounded-lg transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('metalworking')}
              </a>
              <a 
                href="#" 
                className="block py-3 px-4 text-lg font-medium hover:text-primary hover:bg-gray-50 rounded-lg transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('foamDecoration')}
              </a>
              <a 
                href="#" 
                className="block py-3 px-4 text-lg font-medium hover:text-primary hover:bg-gray-50 rounded-lg transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('about')}
              </a>
              <a 
                href="#" 
                className="block py-3 px-4 text-lg font-medium hover:text-primary hover:bg-gray-50 rounded-lg transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('contacts')}
              </a>
            </div>
            
            <div className="pt-6 border-t border-gray-200">
              <LanguageSwitcher />
              <div className="mt-4 flex items-center text-sm text-gray-600">
                <Phone className="h-4 w-4 mr-2" />
                <span>{PHONE_NUMBER_DISPLAY}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modern Hero Section */}
      <section ref={heroRef} className="hero-modern red-gradient-1 parallax-container texture-grain relative z-10">
        {/* Organic SVG Background Shapes */}
        <svg className="parallax-element w-96 h-96 top-10 left-10" viewBox="0 0 400 400" fill="none">
          <defs>
            <filter id="blur1">
              <feGaussianBlur stdDeviation="30" />
            </filter>
          </defs>
          <path d="M200,50 Q300,100 350,200 Q300,300 200,350 Q100,300 50,200 Q100,100 200,50" 
                fill="var(--red-tomato)" filter="url(#blur1)" opacity="0.4" />
        </svg>
        
        <svg className="parallax-element w-80 h-80 bottom-20 right-20" viewBox="0 0 300 300" fill="none">
          <defs>
            <filter id="blur2">
              <feGaussianBlur stdDeviation="25" />
            </filter>
          </defs>
          <circle cx="150" cy="150" r="120" fill="var(--red-pinkish)" filter="url(#blur2)" opacity="0.3" />
        </svg>
        
        <svg className="parallax-element w-72 h-72 top-1/2 right-1/4" viewBox="0 0 280 280" fill="none">
          <defs>
            <filter id="blur3">
              <feGaussianBlur stdDeviation="20" />
            </filter>
          </defs>
          <ellipse cx="140" cy="140" rx="100" ry="60" fill="var(--red-deep-crimson)" filter="url(#blur3)" opacity="0.2" />
        </svg>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="hero-content py-20">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 slide-up text-black">
              {t('heroTitle')}
            </h1>
            <p className="text-xl lg:text-2xl mb-12 max-w-3xl mx-auto opacity-90 slide-up text-black">
              {t('heroSubtitle')}
            </p>
            <div className="flex flex-wrap justify-center gap-6 scale-in">
              <Link href="/catalog">
                <Button className="px-8 py-4 text-lg bg-black text-white hover:bg-gray-800 big-button-shadow big-pulse-animation" 
                        data-testid="catalog-button">
                  {t('catalogButton')}
                </Button>
              </Link>
              <Button 
                variant="outline" 
                className="px-8 py-4 text-lg bg-black text-white hover:bg-gray-800 border-2 border-black big-button-shadow big-heartbeat-animation"
                onClick={() => setContactFormOpen(true)}
                data-testid="consultation-button"
              >
                {t('consultationButton')}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* KPI Stats Section */}
      <section className="py-16 bg-gray-50 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-20">
            <div className="kpi-card-black-red red-hover-transform text-center relative z-10">
              <div className="kpi-value-black">500+</div>
              <div className="kpi-label-red">{t('clientsServed')}</div>
            </div>
            <div className="kpi-card-black-red red-hover-transform text-center relative z-10">
              <div className="kpi-value-black">1000+</div>
              <div className="kpi-label-red">{t('equipmentSold')}</div>
            </div>
            <div className="kpi-card-black-red red-hover-transform text-center relative z-10">
              <div className="kpi-value-black">24/7</div>
              <div className="kpi-label-red">{t('support')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 slide-up">{t('mainCategories')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 bounce-in">
            {categories?.map((category) => (
              <Link key={category.id} href={`/catalog?categoryId=${category.id}`}>
                <Card className="overflow-hidden cursor-pointer red-hover-transform glass-panel red-shadow-soft transition-all duration-300" 
                      data-testid={`category-card-${category.id}`}>
                  {category.image && (
                    <div className="relative overflow-hidden">
                      <img
                        src={category.image}
                        alt={isRussian ? category.name_ru : category.name_uz}
                        className="w-full h-32 md:h-48 object-cover transition-transform duration-300 hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    </div>
                  )}
                  <CardContent className="p-3 md:p-6">
                    <h3 className="font-bold text-sm md:text-xl mb-2 md:mb-3 text-gray-800 leading-tight">
                      {isRussian ? category.name_ru : category.name_uz}
                    </h3>
                    <p className="text-gray-600 text-xs md:text-sm mb-3 md:mb-4 line-height-relaxed hidden md:block">
                      {isRussian ? category.description_ru : category.description_uz}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-red-600 font-semibold pulse-red text-xs md:text-sm">
                        {t('productsCount', { count: category.productCount || 0 })}
                      </span>
                      <div className="w-6 h-6 md:w-8 md:h-8 bg-red-100 rounded-full flex items-center justify-center red-icon-flip">
                        <svg className="w-3 h-3 md:w-4 md:h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold text-primary mb-4">FARIDUN</div>
              <p className="text-sm text-white mb-4">
                {t('industrialEquipment')}
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">{t('categories')}</h3>
              <ul className="space-y-2 text-sm text-white">
                <li><a href="#" className="hover:text-red-500">{t('woodworking')}</a></li>
                <li><a href="#" className="hover:text-red-500">{t('metalworking')}</a></li>
                <li><a href="#" className="hover:text-red-500">{t('foamDecoration')}</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">{t('company')}</h3>
              <ul className="space-y-2 text-sm text-white">
                <li><a href="#" className="hover:text-red-500">{t('aboutUs')}</a></li>
                <li><a href="#" className="hover:text-red-500">{t('news')}</a></li>
                <li><a href="#" className="hover:text-red-500">{t('warranty')}</a></li>
                <li><a href="#" className="hover:text-red-500">{t('delivery')}</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">{t('contacts')}</h3>
              <div className="space-y-3 text-sm text-white">
                <div className="space-y-2">
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 mr-2 icon-footer-blink" />
                    <div className="phone-footer-blink">{PHONE_NUMBER_DISPLAY}</div>
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 mr-2 icon-footer-blink" />
                    <div className="phone-footer-blink">+998 33 704 44 40</div>
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 mr-2 icon-footer-blink" />
                    <div className="phone-footer-blink">+998 99 704 44 40</div>
                  </div>
                </div>
                <div>info@faridun.uz</div>
                <div>Buxoro shahri, H.A. Gijduvoniy ko'chasi 1-uy</div>
                <div className="flex items-center space-x-4 mt-2">
                  <a href="https://www.instagram.com/faridun_technology/" className="flex items-center space-x-1 text-white hover:text-red-500">
                    <SiInstagram className="h-4 w-4" />
                    <span>Instagram</span>
                  </a>
                  <a href="https://t.me/+998997074440" className="flex items-center space-x-1 text-white hover:text-red-500">
                    <SiTelegram className="h-4 w-4" />
                    <span>Telegram</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-600 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-white">© 2025 FARIDUN. {t('allRightsReserved')}</p>
          </div>
        </div>
      </footer>

      <ContactForm 
        open={contactFormOpen} 
        onOpenChange={setContactFormOpen}
      />
    </div>
  );
}
