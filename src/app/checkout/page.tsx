import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { ShoppingCart } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  return (
    <div className="container py-8 md:py-12 px-4 md:px-6">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingCart className="h-6 w-6" />
            <span>تسویه حساب</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="space-y-4">
                <h3 className="font-semibold">اطلاعات ارسال</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="province">استان</Label>
                        <Input id="province" placeholder="مثلا: تهران" required dir="rtl" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="city">شهر</Label>
                        <Input id="city" placeholder="مثلا: تهران" required dir="rtl" />
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="address">آدرس کامل</Label>
                    <Input id="address" placeholder="خیابان اصلی، کوچه فرعی، پلاک ۱۰" required dir="rtl" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="postal-code">کد پستی</Label>
                        <Input id="postal-code" placeholder="۱۲۳۴۵۶۷۸۹۰" required dir="ltr" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="phone">شماره تماس</Label>
                        <Input id="phone" type="tel" placeholder="۰۹۱۲۳۴۵۶۷۸۹" required dir="ltr" />
                    </div>
                </div>
            </div>
            <Separator />
            <div className="flex justify-between items-center text-lg font-bold">
                <span>مجموع کل:</span>
                <span>۲,۵۰۰,۰۰۰ تومان</span>
            </div>
        </CardContent>
        <CardFooter className="flex flex-col sm:flex-row gap-4">
            <Button className="w-full sm:w-auto" size="lg">پرداخت نهایی</Button>
            <Button variant="outline" className="w-full sm:w-auto" asChild size="lg">
                <Link href="/products">ادامه خرید</Link>
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
