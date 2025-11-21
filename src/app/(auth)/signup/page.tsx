import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/icons/logo';

export default function SignupPage() {
  return (
    <div className="flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
                <Logo className="h-12" />
            </div>
          <CardTitle className="text-2xl font-headline">ایجاد حساب کاربری</CardTitle>
          <CardDescription>
            برای شروع ماجراجویی خود در دنیای هنر ایرانی، ثبت‌نام کنید.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">نام کامل</Label>
            <Input id="name" placeholder="نام و نام خانوادگی" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">ایمیل</Label>
            <Input id="email" type="email" placeholder="m@example.com" required dir="ltr" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">رمز عبور</Label>
            <Input id="password" type="password" required dir="ltr" />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button className="w-full">ثبت‌نام</Button>
          <div className="text-center text-sm">
            قبلاً حساب کاربری ساخته‌اید؟{' '}
            <Link href="/login" className="underline text-primary">
              وارد شوید
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
