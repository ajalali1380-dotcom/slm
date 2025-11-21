import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="container py-8 md:py-12 px-4 md:px-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">خانه</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>تماس با ما</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="mt-6 grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h1 className="text-3xl md:text-4xl font-headline">در تماس باشید</h1>
          <p className="text-muted-foreground">
            سوال، پیشنهاد یا انتقادی دارید؟ ما همیشه آماده شنیدن صدای شما هستیم. از طریق فرم زیر یا راه‌های ارتباطی دیگر با ما در تماس باشید.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Mail className="w-6 h-6 text-primary" />
              <a href="mailto:support@iranimarket.com" className="text-muted-foreground hover:text-primary">support@iranimarket.com</a>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="w-6 h-6 text-primary" />
              <span className="text-muted-foreground" dir="ltr">۰۲۱-۱۲۳۴۵۶۷۸</span>
            </div>
            <div className="flex items-center gap-4">
              <MapPin className="w-6 h-6 text-primary" />
              <span className="text-muted-foreground">تهران، خیابان آزادی، پلاک ۱۰</span>
            </div>
          </div>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>ارسال پیام</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">نام شما</Label>
                <Input id="name" placeholder="نام خود را وارد کنید" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">ایمیل</Label>
                <Input id="email" type="email" placeholder="ایمیل خود را وارد کنید" dir="ltr" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">پیام شما</Label>
                <Textarea id="message" placeholder="متن پیام شما..." rows={5} />
              </div>
              <Button type="submit" className="w-full">ارسال پیام</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
