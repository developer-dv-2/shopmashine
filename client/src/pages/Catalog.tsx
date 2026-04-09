import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { SearchBar } from '@/components/SearchBar';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { ProductCard } from '@/components/ProductCard';
import { ProductFilters } from '@/components/ProductFilters';
import { ContactForm } from '@/components/ContactForm';
import { type Product, type Category } from '@shared/schema';
import { useTranslation } from 'react-i18next';
import { Phone, Grid, List, Filter, ChevronDown } from 'lucide-react';
import logoUrl from '@/assets/logo.png';
import { PHONE_NUMBER_DISPLAY } from '@/lib/constants';

export default function Catalog() {
  const { t } = useTranslation();
  const [location] = useLocation();
  const [contactFormOpen, setContactFormOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [sortBy, setSortBy] = useState('popularity');
  const [viewMode, setViewMode] = useState('grid');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [mobileSortOpen, setMobileSortOpen] = useState(false);
  
  // Parse URL parameters
  const urlParams = new URLSearchParams(window.location.search);
  const [filters, setFilters] = useState({
    search: urlParams.get('search') || '',
    categoryId: urlParams.get('categoryId') || '',
    brand: urlParams.get('brand') || '',
    minPrice: urlParams.get('minPrice') ? parseInt(urlParams.get('minPrice')!) : undefined,
    maxPrice: urlParams.get('maxPrice') ? parseInt(urlParams.get('maxPrice')!) : undefined,
  });

  const { data: categories, isLoading: categoriesLoading } = useQuery<Category[]>({
    queryKey: ['/api/categories'],
  });

  const { data: products, isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ['/api/products', filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== '') {
          params.append(key, value.toString());
        }
      });
      
      const response = await fetch(`/api/products?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch products');
      return response.json();
    },
  });

  const handleSearch = (query: string) => {
    setFilters(prev => ({ ...prev, search: query }));
    updateURL({ ...filters, search: query });
  };

  const handleFiltersChange = (newFilters: any) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);
    updateURL(updatedFilters);
  };

  const updateURL = (newFilters: any) => {
    const params = new URLSearchParams();
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value !== undefined && value !== '' && value !== null) {
        params.append(key, String(value));
      }
    });
    
    const newURL = `/catalog${params.toString() ? `?${params.toString()}` : ''}`;
    window.history.replaceState({}, '', newURL);
  };

  const handleOrderClick = (product: Product) => {
    setSelectedProduct(product);
    setContactFormOpen(true);
  };

  if (categoriesLoading || productsLoading) {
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
          {/* Desktop header */}
          <div className="hidden md:flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <img src={logoUrl} alt="FARIDUN" className="h-16 cursor-pointer" />
              </Link>
              <div className="text-sm text-muted-foreground">
                {t('industrialEquipment')}
              </div>
            </div>
            
            <SearchBar onSearch={handleSearch} />
            
            <div className="flex items-center space-x-4">
              <LanguageSwitcher />
              <div className="flex items-center text-sm">
                <Phone className="h-4 w-4 mr-2" />
                <span>{PHONE_NUMBER_DISPLAY}</span>
              </div>
            </div>
          </div>
          
          {/* Mobile header */}
          <div className="md:hidden">
            <div className="flex items-center justify-between h-14">
              <Link href="/">
                <img src={logoUrl} alt="FARIDUN" className="h-10 w-auto cursor-pointer" />
              </Link>
              <LanguageSwitcher />
            </div>
            <div className="pb-3">
              <SearchBar onSearch={handleSearch} />
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-card border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-8 h-14 overflow-x-auto">
            <Link href="/" className="text-sm font-medium hover:text-primary whitespace-nowrap">
              {t('home')}
            </Link>
            <Link href="/catalog" className="text-sm font-medium text-primary whitespace-nowrap">
              {t('catalog')}
            </Link>
            <a href="#" className="text-sm font-medium hover:text-primary whitespace-nowrap">
              {t('woodworking')}
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary whitespace-nowrap">
              {t('metalworking')}
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary whitespace-nowrap">
              {t('foamDecoration')}
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Desktop Title and Controls */}
        <div className="hidden md:flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">{t('productCatalog')}</h1>
          <div className="flex items-center space-x-4">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48" data-testid="sort-select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popularity">{t('sortByPopularity')}</SelectItem>
                <SelectItem value="price-low">{t('sortByPriceLow')}</SelectItem>
                <SelectItem value="price-high">{t('sortByPriceHigh')}</SelectItem>
                <SelectItem value="date">{t('sortByDate')}</SelectItem>
              </SelectContent>
            </Select>
            
            <div className="flex border border-border rounded-lg">
              <Button
                variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                data-testid="view-grid-button"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                data-testid="view-list-button"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Title and Controls */}
        <div className="md:hidden mb-6">
          <h1 className="text-2xl font-bold mb-4">{t('productCatalog')}</h1>
          
          {/* Mobile Controls Bar */}
          <div className="flex gap-3 mb-4">
            <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="flex-1 h-11 justify-center" data-testid="button-filter">
                  <Filter className="h-4 w-4 mr-2" />
                  {t('filters')}
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="h-[80vh]">
                <SheetHeader className="mb-4">
                  <SheetTitle>{t('filters')}</SheetTitle>
                </SheetHeader>
                <div className="overflow-y-auto">
                  {categories && (
                    <ProductFilters
                      categories={categories}
                      onFiltersChange={(newFilters) => {
                        handleFiltersChange(newFilters);
                        setMobileFiltersOpen(false);
                      }}
                    />
                  )}
                </div>
              </SheetContent>
            </Sheet>

            <Sheet open={mobileSortOpen} onOpenChange={setMobileSortOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="flex-1 h-11 justify-center" data-testid="button-sort">
                  <ChevronDown className="h-4 w-4 mr-2" />
                  {t('sort')}
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="h-auto">
                <SheetHeader className="mb-4">
                  <SheetTitle>{t('sortBy')}</SheetTitle>
                </SheetHeader>
                <div className="space-y-3 pb-6">
                  {[
                    { value: 'popularity', label: t('sortByPopularity') },
                    { value: 'price-low', label: t('sortByPriceLow') },
                    { value: 'price-high', label: t('sortByPriceHigh') },
                    { value: 'date', label: t('sortByDate') }
                  ].map((option) => (
                    <Button
                      key={option.value}
                      variant={sortBy === option.value ? "default" : "outline"}
                      className="w-full h-11 justify-start"
                      onClick={() => {
                        setSortBy(option.value);
                        setMobileSortOpen(false);
                      }}
                    >
                      {option.label}
                    </Button>
                  ))}
                </div>
              </SheetContent>
            </Sheet>

            <Button
              variant={viewMode === 'grid' ? 'default' : 'outline'}
              className="h-11 px-4"
              onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
              data-testid="button-view"
            >
              {viewMode === 'grid' ? <List className="h-4 w-4" /> : <Grid className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Filters Sidebar */}
          <aside className="hidden md:block w-64 shrink-0">
            {categories && (
              <ProductFilters
                categories={categories}
                onFiltersChange={handleFiltersChange}
              />
            )}
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {products && products.length > 0 ? (
              <div className={`grid gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' 
                  : 'grid-cols-1'
              }`}>
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOrderClick={handleOrderClick}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12" data-testid="no-products-message">
                <div className="text-lg text-muted-foreground">{t('noProducts')}</div>
              </div>
            )}
          </div>
        </div>
      </div>

      <ContactForm 
        open={contactFormOpen} 
        onOpenChange={setContactFormOpen}
        product={selectedProduct || undefined}
      />
    </div>
  );
}
