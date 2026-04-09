import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AdminLayout } from '@/components/AdminLayout';
import { Button } from '@/components/ui/button';
import { useAdminAuth } from '@/hooks/useAdminAuth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { type Inquiry, type Product } from '@shared/schema';
import { useTranslation } from 'react-i18next';
import { Eye, Phone, Mail, CheckCircle, Clock, XCircle } from 'lucide-react';

export default function AdminOrders() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  useAdminAuth(); // Protect this page

  const { data: inquiries, isLoading: inquiriesLoading } = useQuery<Inquiry[]>({
    queryKey: ['/api/inquiries'],
  });

  const { data: products } = useQuery<Product[]>({
    queryKey: ['/api/products'],
  });

  const updateInquiryMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const response = await apiRequest('PUT', `/api/inquiries/${id}`, { status });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/inquiries'] });
      toast({
        title: 'Успешно',
        description: 'Статус заявки обновлен',
      });
    },
    onError: () => {
      toast({
        title: 'Ошибка',
        description: 'Не удалось обновить статус заявки',
        variant: 'destructive',
      });
    },
  });

  const handleStatusChange = (id: string, status: string) => {
    updateInquiryMutation.mutate({ id, status });
  };

  const handleViewDetails = (inquiry: Inquiry) => {
    setSelectedInquiry(inquiry);
    setDialogOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new':
        return 'bg-blue-100 text-blue-800';
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'new':
        return 'Новая';
      case 'in_progress':
        return 'В работе';
      case 'completed':
        return 'Завершена';
      default:
        return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'new':
        return <Clock className="h-4 w-4" />;
      case 'in_progress':
        return <Clock className="h-4 w-4" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4" />;
      default:
        return <XCircle className="h-4 w-4" />;
    }
  };

  const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getProductName = (productId: string | null) => {
    if (!productId) return 'Общий запрос';
    const product = products?.find(p => p.id === productId);
    return product?.name_ru || 'Неизвестный товар';
  };

  if (inquiriesLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-lg">{t('loading')}</div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">{t('orderManagement')}</h1>
          <p className="text-muted-foreground">Просмотр и обработка заявок клиентов</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Всего заявок</p>
                  <p className="text-3xl font-bold">{inquiries?.length || 0}</p>
                </div>
                <Mail className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Новые</p>
                  <p className="text-3xl font-bold">
                    {inquiries?.filter(i => i.status === 'new').length || 0}
                  </p>
                </div>
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">В работе</p>
                  <p className="text-3xl font-bold">
                    {inquiries?.filter(i => i.status === 'in_progress').length || 0}
                  </p>
                </div>
                <Clock className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Завершенные</p>
                  <p className="text-3xl font-bold">
                    {inquiries?.filter(i => i.status === 'completed').length || 0}
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Список заявок</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Клиент</TableHead>
                    <TableHead>Товар</TableHead>
                    <TableHead>Дата</TableHead>
                    <TableHead>Статус</TableHead>
                    <TableHead>Действия</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inquiries?.map((inquiry, index) => (
                    <TableRow key={inquiry.id}>
                      <TableCell className="font-mono">
                        #{(index + 1).toString().padStart(3, '0')}
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{inquiry.name}</div>
                          <div className="text-sm text-muted-foreground flex items-center gap-2">
                            <Phone className="h-3 w-3" />
                            {inquiry.phone}
                          </div>
                          {inquiry.email && (
                            <div className="text-sm text-muted-foreground flex items-center gap-2">
                              <Mail className="h-3 w-3" />
                              {inquiry.email}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="max-w-xs">
                          <div className="font-medium truncate">
                            {getProductName(inquiry.productId)}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {inquiry.createdAt && formatDate(inquiry.createdAt)}
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(inquiry.status)}>
                          <div className="flex items-center gap-1">
                            {getStatusIcon(inquiry.status)}
                            {getStatusText(inquiry.status)}
                          </div>
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleViewDetails(inquiry)}
                            data-testid={`view-inquiry-${inquiry.id}`}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          {inquiry.status === 'new' && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleStatusChange(inquiry.id, 'in_progress')}
                              data-testid={`accept-inquiry-${inquiry.id}`}
                            >
                              Принять
                            </Button>
                          )}
                          {inquiry.status === 'in_progress' && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleStatusChange(inquiry.id, 'completed')}
                              data-testid={`complete-inquiry-${inquiry.id}`}
                            >
                              Завершить
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              
              {!inquiries || inquiries.length === 0 && (
                <div className="text-center py-8 text-muted-foreground" data-testid="no-inquiries-message">
                  Заявки не найдены
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Inquiry Details Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Детали заявки</DialogTitle>
            </DialogHeader>
            
            {selectedInquiry && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Клиент</h3>
                    <p className="text-lg font-medium">{selectedInquiry.name}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Статус</h3>
                    <Badge className={getStatusColor(selectedInquiry.status)}>
                      <div className="flex items-center gap-1">
                        {getStatusIcon(selectedInquiry.status)}
                        {getStatusText(selectedInquiry.status)}
                      </div>
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Телефон</h3>
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      {selectedInquiry.phone}
                    </p>
                  </div>
                  {selectedInquiry.email && (
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">Email</h3>
                      <p className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        {selectedInquiry.email}
                      </p>
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Товар</h3>
                  <p className="text-lg">{getProductName(selectedInquiry.productId)}</p>
                </div>

                {selectedInquiry.message && (
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Сообщение</h3>
                    <p className="text-sm bg-muted p-3 rounded-lg">
                      {selectedInquiry.message}
                    </p>
                  </div>
                )}

                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Дата создания</h3>
                  <p>{selectedInquiry.createdAt && formatDate(selectedInquiry.createdAt)}</p>
                </div>

                <div className="flex justify-end space-x-2">
                  {selectedInquiry.status === 'new' && (
                    <Button
                      onClick={() => {
                        handleStatusChange(selectedInquiry.id, 'in_progress');
                        setDialogOpen(false);
                      }}
                      data-testid="accept-inquiry-modal"
                    >
                      Принять в работу
                    </Button>
                  )}
                  {selectedInquiry.status === 'in_progress' && (
                    <Button
                      onClick={() => {
                        handleStatusChange(selectedInquiry.id, 'completed');
                        setDialogOpen(false);
                      }}
                      data-testid="complete-inquiry-modal"
                    >
                      Завершить
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    onClick={() => setDialogOpen(false)}
                    data-testid="close-inquiry-modal"
                  >
                    Закрыть
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
