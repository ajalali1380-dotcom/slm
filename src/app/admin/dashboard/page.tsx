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
import { DashboardStats } from "@/components/admin/dashboard-stats";
import { SalesChart } from "@/components/admin/sales-chart";
import { mockOrders } from "@/lib/data";

function getStatusVariant(status: string) {
    switch (status) {
        case 'pending': return 'default';
        case 'processing': return 'secondary';
        case 'shipped': return 'outline';
        case 'delivered': return 'destructive'; // Just for variety, could be another color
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

export default function DashboardPage() {
    const recentOrders = mockOrders.slice(0, 5);
  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">داشبورد</h2>
      </div>
      <DashboardStats />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4">
            <SalesChart />
        </div>
        <Card className="col-span-4 lg:col-span-3">
          <CardHeader>
            <CardTitle>سفارشات اخیر</CardTitle>
            <CardDescription>
              شما {mockOrders.length} سفارش در این ماه داشته‌اید.
            </CardDescription>
          </CardHeader>
          <CardContent>
          <Table>
            <TableHeader>
                <TableRow>
                <TableHead>مشتری</TableHead>
                <TableHead>وضعیت</TableHead>
                <TableHead className="text-left">مبلغ</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {recentOrders.map((order) => (
                <TableRow key={order.id}>
                    <TableCell>
                    <div className="font-medium">{order.customerName}</div>
                    <div className="hidden text-sm text-muted-foreground md:inline">
                        {order.customerEmail}
                    </div>
                    </TableCell>
                    <TableCell>
                    <Badge variant={getStatusVariant(order.status)}>
                        {translateStatus(order.status)}
                    </Badge>
                    </TableCell>
                    <TableCell className="text-left">{new Intl.NumberFormat('fa-IR').format(order.total)} تومان</TableCell>
                </TableRow>
                ))}
            </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
