import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { type Product } from '@shared/schema';
import { useTranslation } from 'react-i18next';
import { Link } from 'wouter';

interface ProductCardProps {
  product: Product;
  onOrderClick: (product: Product) => void;
}

export function ProductCard({ product, onOrderClick }: ProductCardProps) {
  const { t, i18n } = useTranslation();
  const isRussian = i18n.language === 'ru';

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

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group" data-testid={`product-card-${product.id}`}>
      <Link href={`/product/${product.id}`}>
        <div>
          {product.images && product.images.length > 0 && (
            <img
              src={product.images[0]}
              alt={isRussian ? product.name_ru : product.name_uz}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200"
            />
          )}
          <CardContent className="p-4">
            <h3 className="font-semibold text-lg mb-2 line-clamp-2">
              {isRussian ? product.name_ru : product.name_uz}
            </h3>
            <div className="flex items-center space-x-2 mb-2">
              {product.brand && (
                <span className="text-sm text-muted-foreground">{product.brand}</span>
              )}
              <Badge className={getStatusColor(product.status)}>
                {getStatusText(product.status)}
              </Badge>
            </div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-2xl font-bold text-primary">{formatPrice(product.price)} сўм</span>
                {product.discountPrice && (
                  <span className="text-lg text-muted-foreground line-through ml-2">
                    {formatPrice(product.discountPrice)} сўм
                  </span>
                )}
              </div>
            </div>
            <div className="text-sm text-muted-foreground mb-3 line-clamp-2">
              {isRussian ? product.description_ru : product.description_uz}
            </div>
          </CardContent>
        </div>
      </Link>
      <div className="px-4 pb-4">
        <Button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onOrderClick(product);
          }}
          className="w-full"
          data-testid={`order-button-${product.id}`}
        >
          {t('order')}
        </Button>
      </div>
    </Card>
  );
}
