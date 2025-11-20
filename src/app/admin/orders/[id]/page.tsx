import { notFound } from 'next/navigation';
import { mockOrders } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { UpdateOrderStatusForm } from './update-order-status-form';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
    TableFooter,
  } from "@/components/ui/table";

export default async function OrderDetailsPage({ params }: { params: { id: string } }) {
  const order = mockOrders.find((o) => o.id === params.id);

  if (!order) {
    notFound();
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price);
  };
  
  const formatDate = (dateString: string) => {
    // In a real app, use a Jalali date library
    return new Date(dateString).toLocaleDateString('fa-IR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
            <h2 className="text-3xl font-bold tracking-tight">سفارش #{order.id}</h2>
            <p className="text-muted-foreground">تاریخ سفارش: {formatDate(order.date)}</p>
        </div>
      </div>
      
      <Card>
        <CardHeader>
            <CardTitle>مدیریت سفارش</CardTitle>
            <CardDescription>وضعیت سفارش را تغییر دهید تا به مشتری اطلاع‌رسانی شود.</CardDescription>
        </CardHeader>
        <CardContent>
            <UpdateOrderStatusForm order={order} />
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
            <CardHeader>
                <CardTitle>اطلاعات مشتری</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                <p><strong>نام:</strong> {order.customerName}</p>
                <p><strong>ایمیل:</strong> {order.customerEmail}</p>
                <p><strong>تلفن:</strong> {order.customerPhone}</p>
                <p><strong>شناسه مشتری:</strong> {order.customerId}</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>اطلاعات ارسال</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                <p><strong>آدرس:</strong> خیابان اصلی، کوچه فرعی، پلاک ۱۰</p>
                <p><strong>شهر:</strong> تهران، استان تهران</p>
                <p><strong>کدپستی:</strong> ۱۲۳۴۵-۶۷۸۹۰</p>
                <p><strong>روش ارسال:</strong> پست پیشتاز</p>
            </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>اقلام سفارش</CardTitle>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>محصول</TableHead>
                        <TableHead>تعداد</TableHead>
                        <TableHead>قیمت واحد</TableHead>
                        <TableHead className="text-left">جمع کل</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {order.items.map((item, index) => (
                        <TableRow key={index}>
                            <TableCell>{item.productName}</TableCell>
                            <TableCell>{item.quantity}</TableCell>
                            <TableCell>{formatPrice(item.price)} تومان</TableCell>
                            <TableCell className="text-left">{formatPrice(item.price * item.quantity)} تومان</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
                <TableFooter>
                    <TableRow>
                        <TableCell colSpan={3} className="font-bold">جمع کل</TableCell>
                        <TableCell className="text-left font-bold">{formatPrice(order.total)} تومان</TableCell>
                    </TableRow>
                </TableFooter>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
