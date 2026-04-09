import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  List,
  Users,
  Settings,
  Menu,
  LogOut,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAdminAuth } from '@/hooks/useAdminAuth';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const { t } = useTranslation();
  const [location] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { getAdminUser, logout } = useAdminAuth();
  const adminUser = getAdminUser();

  const navigation = [
    {
      name: t('dashboard'),
      href: '/admin',
      icon: LayoutDashboard,
      current: location === '/admin',
    },
    {
      name: t('productManagement'),
      href: '/admin/products',
      icon: Package,
      current: location === '/admin/products',
    },
    {
      name: t('orderManagement'),
      href: '/admin/orders',
      icon: ShoppingCart,
      current: location === '/admin/orders',
    },
    {
      name: t('categoryManagement'),
      href: '/admin/categories',
      icon: List,
      current: location === '/admin/categories',
    },
    {
      name: t('users'),
      href: '/admin/users',
      icon: Users,
      current: location === '/admin/users',
    },
    {
      name: t('settings'),
      href: '/admin/settings',
      icon: Settings,
      current: location === '/admin/settings',
    },
  ];

  const Sidebar = ({ mobile = false }) => (
    <div className={`flex flex-col h-full ${mobile ? 'pt-6' : ''}`}>
      <div className="p-6 border-b">
        <h2 className="text-xl font-bold">FARIDUN Admin</h2>
        <p className="text-sm text-muted-foreground">{adminUser?.username || 'Admin'}</p>
      </div>
      
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.name}>
                <Link href={item.href}>
                  <a
                    className={`flex items-center px-4 py-3 text-sm rounded-lg hover:bg-secondary transition-colors ${
                      item.current ? 'bg-secondary font-medium' : ''
                    }`}
                    onClick={() => mobile && setSidebarOpen(false)}
                    data-testid={`nav-${item.href.replace('/admin', '').replace('/', '') || 'dashboard'}`}
                  >
                    <Icon className="mr-3 h-4 w-4" />
                    {item.name}
                  </a>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      
      {!mobile && (
        <div className="p-4 border-t space-y-2">
          <Button 
            variant="outline" 
            className="w-full" 
            onClick={logout}
            data-testid="logout-button"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Chiqish
          </Button>
          <Link href="/">
            <Button variant="outline" className="w-full" data-testid="back-to-site-button">
              Saytga qaytish
            </Button>
          </Link>
        </div>
      )}
    </div>
  );

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop sidebar */}
      <div className="hidden lg:flex lg:w-80 lg:flex-col lg:fixed lg:inset-y-0 bg-card border-r">
        <Sidebar />
      </div>

      {/* Mobile sidebar */}
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <div className="flex items-center p-4 lg:hidden border-b">
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" data-testid="mobile-menu-button">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <h1 className="ml-4 text-xl font-bold">{t('adminPanel')}</h1>
        </div>
        
        <SheetContent side="left" className="p-0 w-80">
          <Sidebar mobile />
        </SheetContent>
      </Sheet>

      {/* Main content */}
      <div className="flex-1 lg:pl-80">
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
