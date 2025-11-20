'use client';

import { useTransition } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { updateOrderStatus } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import type { Order } from '@/lib/types';

interface UpdateOrderStatusFormProps {
  order: Order;
}

const statusOptions: Order['status'][] = [
  'pending',
  'processing',
  'shipped',
  'delivered',
  'cancelled',
];

const statusTranslations: Record<Order['status'], string> = {
  pending: 'در انتظار پرداخت',
  processing: 'در حال پردازش',
  shipped: 'ارسال شده',
  delivered: 'تحویل شده',
  cancelled: 'لغو شده',
};

export function UpdateOrderStatusForm({ order }: UpdateOrderStatusFormProps) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleStatusChange = (newStatus: Order['status']) => {
    startTransition(async () => {
      const result = await updateOrderStatus(order, newStatus);
      if (result.success) {
        toast({
          title: 'موفقیت‌آمیز',
          description: result.message,
        });
      } else {
        toast({
          title: 'خطا',
          description: result.message,
          variant: 'destructive',
        });
      }
    });
  };

  return (
    <div className="flex items-center gap-4">
      <h3 className="text-lg font-semibold">تغییر وضعیت سفارش:</h3>
      <Select
        defaultValue={order.status}
        onValueChange={(value: Order['status']) => handleStatusChange(value)}
        disabled={isPending}
        dir="rtl"
      >
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="انتخاب وضعیت" />
        </SelectTrigger>
        <SelectContent>
          {statusOptions.map((status) => (
            <SelectItem key={status} value={status}>
              {statusTranslations[status]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {isPending && <p className="text-sm text-muted-foreground">در حال بروزرسانی...</p>}
    </div>
  );
}
