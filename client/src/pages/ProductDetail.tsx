import { Link, useRoute } from 'wouter';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SearchBar } from '@/components/SearchBar';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { ContactForm } from '@/components/ContactForm';
import { type Product } from '@shared/schema';
import { useTranslation } from 'react-i18next';
import { Phone, ArrowLeft, Mail } from 'lucide-react';
import logoUrl from '@/assets/logo.png';
import { PHONE_NUMBER_DISPLAY } from '@/lib/constants';

export default function ProductDetail() {
  const { t, i18n } = useTranslation();
  const isRussian = i18n.language === 'ru';
  const [match, params] = useRoute('/product/:id');
  const [contactFormOpen, setContactFormOpen] = useState(false);
  const [mainImage, setMainImage] = useState(0);

  const { data: product, isLoading } = useQuery<Product>({
    queryKey: ['/api/products', params?.id],
    queryFn: async () => {
      const response = await fetch(`/api/products/${params?.id}`);
      if (!response.ok) throw new Error('Product not found');
      return response.json();
    },
    enabled: !!params?.id,
  });

  const handleSearch = (query: string) => {
    window.location.href = `/catalog?search=${encodeURIComponent(query)}`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">{t('loading')}</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg text-muted-foreground">Product not found</div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in_stock':
        return 'bg-green-100 text-green-800';
      case 'out_of_stock':
        return 'bg-red-100 text-red-800';
      case 'on_order':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'in_stock':
        return t('inStock');
      case 'out_of_stock':
        return t('outOfStock');
      case 'on_order':
        return t('onOrder');
      default:
        return status;
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ').format(price);
  };

  const specifications = product.specifications ? JSON.parse(product.specifications) : {};

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <img src={logoUrl} alt="FARIDUN" className="h-16 cursor-pointer" />
              </Link>
              <div className="hidden md:block text-sm text-muted-foreground">
                {t('industrialEquipment')}
              </div>
            </div>
            
            <SearchBar onSearch={handleSearch} />
            
            <div className="flex items-center space-x-4">
              <LanguageSwitcher />
              <div className="hidden md:flex items-center text-sm">
                <Phone className="h-4 w-4 mr-2 icon-menu-blink" />
                <span className="phone-menu-blink">{PHONE_NUMBER_DISPLAY}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-card border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-8 h-14">
            <Link href="/catalog">
              <Button variant="ghost" size="sm" data-testid="back-to-catalog-button">
                <ArrowLeft className="h-4 w-4 mr-2" />
                {t('catalog')}
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Product Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square rounded-lg overflow-hidden bg-muted">
              {product.images && product.images.length > 0 ? (
                <img
                  src={product.images[mainImage] || product.images[0]}
                  alt={isRussian ? product.name_ru : product.name_uz}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                  No image available
                </div>
              )}
            </div>
            
            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setMainImage(index)}
                    className={`aspect-square rounded border overflow-hidden ${
                      mainImage === index ? 'ring-2 ring-primary' : ''
                    }`}
                    data-testid={`product-image-${index}`}
                  >
                    <img
                      src={image}
                      alt={`${isRussian ? product.name_ru : product.name_uz} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-4">
                {isRussian ? product.name_ru : product.name_uz}
              </h1>
              
              <div className="flex items-center space-x-2 mb-4">
                {product.brand && (
                  <span className="text-lg font-medium text-muted-foreground">{product.brand}</span>
                )}
                <Badge className={getStatusColor(product.status)}>
                  {getStatusText(product.status)}
                </Badge>
              </div>
              
              <div className="mb-6">
                <div className="flex items-center space-x-4 mb-2">
                  <span className="text-3xl font-bold text-primary">{formatPrice(product.price)} сўм</span>
                  {product.discountPrice && (
                    <>
                      <span className="text-xl text-muted-foreground line-through">
                        {formatPrice(product.discountPrice)} сўм
                      </span>
                      <Badge variant="destructive">
                        -{Math.round(((product.discountPrice - product.price) / product.discountPrice) * 100)}%
                      </Badge>
                    </>
                  )}
                </div>
                <div className="text-sm text-muted-foreground">
                  QQS siz narx: {formatPrice(Math.round(product.price / 1.12))} сўм
                </div>
              </div>

              <div className="space-y-4">
                <Button
                  onClick={() => setContactFormOpen(true)}
                  className="w-full"
                  data-testid="request-offer-button"
                >
                  <Mail className="mr-2 h-4 w-4" />
                  {t('requestOffer')}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setContactFormOpen(true)}
                  className="w-full"
                  data-testid="request-call-button"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  {t('requestCall')}
                </Button>
              </div>
            </div>

            {/* Description */}
            <div>
              <p className="text-muted-foreground">
                {isRussian ? product.description_ru : product.description_uz}
              </p>
            </div>

            {/* Technical Specifications */}
            {Object.keys(specifications).length > 0 && (
              <div className="border-t pt-6">
                <h3 className="text-xl font-semibold mb-4">{t('technicalSpecs')}</h3>
                <div className="space-y-3 text-sm">
                  {Object.entries(specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">{key}</span>
                      <span className="font-mono">{value as string}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <ContactForm 
        open={contactFormOpen} 
        onOpenChange={setContactFormOpen}
        product={product}
      />
    </div>
  );
}
