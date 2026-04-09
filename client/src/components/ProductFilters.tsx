import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { type Category } from '@shared/schema';
import { useTranslation } from 'react-i18next';

interface ProductFiltersProps {
  categories: Category[];
  onFiltersChange: (filters: {
    categoryId?: string;
    brand?: string;
    minPrice?: number;
    maxPrice?: number;
  }) => void;
}

export function ProductFilters({ categories, onFiltersChange }: ProductFiltersProps) {
  const { t, i18n } = useTranslation();
  const isRussian = i18n.language === 'ru';
  
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedBrand, setSelectedBrand] = useState<string>('');
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');

  const brands = ['LIGA Machinery', 'TrumpfLaser', 'MetalCraft', 'Felder Group', 'Altendorf'];

  const handleApplyFilters = () => {
    const filters: any = {};
    
    if (selectedCategory) filters.categoryId = selectedCategory;
    if (selectedBrand) filters.brand = selectedBrand;
    if (minPrice) filters.minPrice = parseInt(minPrice);
    if (maxPrice) filters.maxPrice = parseInt(maxPrice);
    
    onFiltersChange(filters);
  };

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    setSelectedCategory(checked ? categoryId : '');
  };

  const handleBrandChange = (brand: string, checked: boolean) => {
    setSelectedBrand(checked ? brand : '');
  };

  return (
    <div className="w-64 space-y-6">
      {/* Category Filter */}
      <Card>
        <CardContent className="p-4">
          <h3 className="font-semibold mb-3">{t('categories')}</h3>
          <div className="space-y-2 text-sm">
            {categories.map((category) => (
              <div key={category.id} className="flex items-center space-x-2">
                <Checkbox
                  id={`category-${category.id}`}
                  checked={selectedCategory === category.id}
                  onCheckedChange={(checked) => handleCategoryChange(category.id, checked as boolean)}
                  data-testid={`filter-category-${category.id}`}
                />
                <Label
                  htmlFor={`category-${category.id}`}
                  className="text-sm font-normal cursor-pointer"
                >
                  {isRussian ? category.name_ru : category.name_uz}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Price Filter */}
      <Card>
        <CardContent className="p-4">
          <h3 className="font-semibold mb-3">{t('price')}</h3>
          <div className="space-y-3">
            <div className="flex space-x-2">
              <Input
                type="number"
                placeholder={t('from')}
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="text-sm"
                data-testid="price-min-input"
              />
              <Input
                type="number"
                placeholder={t('to')}
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="text-sm"
                data-testid="price-max-input"
              />
            </div>
            <Button
              onClick={handleApplyFilters}
              className="w-full text-sm"
              data-testid="apply-filters-button"
            >
              {t('apply')}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Brand Filter */}
      <Card>
        <CardContent className="p-4">
          <h3 className="font-semibold mb-3">{t('manufacturer')}</h3>
          <div className="space-y-2 text-sm">
            {brands.map((brand) => (
              <div key={brand} className="flex items-center space-x-2">
                <Checkbox
                  id={`brand-${brand}`}
                  checked={selectedBrand === brand}
                  onCheckedChange={(checked) => handleBrandChange(brand, checked as boolean)}
                  data-testid={`filter-brand-${brand.toLowerCase().replace(/\s+/g, '-')}`}
                />
                <Label
                  htmlFor={`brand-${brand}`}
                  className="text-sm font-normal cursor-pointer"
                >
                  {brand}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
