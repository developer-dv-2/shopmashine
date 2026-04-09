import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { AdminLayout } from '@/components/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { type Product, type Inquiry } from '@shared/schema';
import { useTranslation } from 'react-i18next';
import { Package, ShoppingCart, TrendingUp, Users } from 'lucide-react';
import { useAdminAuth } from '@/hooks/useAdminAuth';

export default function Admin() {
  const { t } = useTranslation();
  useAdminAuth(); // Protect this page

  const { data: products } = useQuery<Product[]>({
    queryKey: ['/api/products'],
  });

  const { data: inquiries } = useQuery<Inquiry[]>({
    queryKey: ['/api/inquiries'],
  });

  const stats = [
    {
      title: 'Всего товаров',
      value: products?.length || 0,
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Заявки',
      value: inquiries?.length || 0,
      icon: ShoppingCart,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Товары в наличии',
      value: products?.filter(p => p.status === 'in_stock').length || 0,
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Новые заявки',
      value: inquiries?.filter(i => i.status === 'new').length || 0,
      icon: Users,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">{t('dashboard')}</h1>
          <p className="text-muted-foreground">Обзор системы управления каталогом</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} data-testid={`stat-card-${index}`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        {stat.title}
                      </p>
                      <p className="text-3xl font-bold">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-full ${stat.bgColor}`}>
                      <Icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Products */}
          <Card>
            <CardHeader>
              <CardTitle>Недавно добавленные товары</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {products?.slice(0, 5).map((product) => (
                  <div key={product.id} className="flex items-center space-x-4">
                    {product.images && product.images.length > 0 && (
                      <img
                        src={product.images[0]}
                        alt={product.name_ru}
                        className="w-12 h-12 object-cover rounded"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {product.name_ru}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {new Intl.NumberFormat('uz-UZ').format(product.price)} сўм
                      </p>
                    </div>
                  </div>
                ))}
                {!products || products.length === 0 && (
                  <p className="text-sm text-muted-foreground">Нет товаров</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recent Inquiries */}
          <Card>
            <CardHeader>
              <CardTitle>Недавние заявки</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {inquiries?.slice(0, 5).map((inquiry) => (
                  <div key={inquiry.id} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{inquiry.name}</p>
                      <p className="text-sm text-muted-foreground">{inquiry.phone}</p>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        inquiry.status === 'new' 
                          ? 'bg-blue-100 text-blue-800'
                          : inquiry.status === 'in_progress'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {inquiry.status === 'new' ? 'Новая' : 
                         inquiry.status === 'in_progress' ? 'В работе' : 'Завершена'}
                      </span>
                    </div>
                  </div>
                ))}
                {!inquiries || inquiries.length === 0 && (
                  <p className="text-sm text-muted-foreground">Нет заявок</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
