import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from '@/components/ui/button';
import { mockOrders } from "@/lib/data";
import { MoreHorizontal } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

function getStatusVariant(status: string) {
    switch (status) {
        case 'pending': return 'default';
        case 'processing': return 'secondary';
        case 'shipped': return 'outline';
        case 'delivered': return 'destructive'; // Just for variety
        case 'cancelled': return 'destructive';
        default: return 'default';
    }
}

function translateStatus(status: string) {
    const translations: { [key: string]: string } = {
        pending: 'در انتظار پرداخت',
        processing: 'در حال پردازش',
        shipped: 'ارسال شده',
        delivered: 'تحویل شده',
        cancelled: 'لغو شده'
    };
    return translations[status] || status;
}

const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fa-IR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
};

export default function OrdersPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>سفارشات</CardTitle>
        <CardDescription>مدیریت سفارشات فروشگاه شما.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>شناسه سفارش</TableHead>
              <TableHead>مشتری</TableHead>
              <TableHead>وضعیت</TableHead>
              <TableHead>تاریخ</TableHead>
              <TableHead className="text-left">مبلغ</TableHead>
              <TableHead>
                <span className="sr-only">عملیات</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockOrders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>{order.customerName}</TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(order.status)}>
                    {translateStatus(order.status)}
                  </Badge>
                </TableCell>
                <TableCell>{formatDate(order.date)}</TableCell>
                <TableCell className="text-left">{new Intl.NumberFormat('fa-IR').format(order.total)} تومان</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>عملیات</DropdownMenuLabel>
                      <DropdownMenuItem asChild>
                        <Link href={`/admin/orders/${order.id}`}>مشاهده جزئیات</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>چاپ فاکتور</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
