import Link from 'next/link';
import { Logo } from '../icons/logo';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Twitter, Instagram, Linkedin, Send } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Logo className="h-10"/>
            </Link>
            <p className="text-sm text-muted-foreground">
              فروشگاه آنلاین ایرانی با بهترین محصولات و صنایع دستی از سراسر ایران.
            </p>
            <div className="flex space-x-4">
              <Link href="#" aria-label="Twitter">
                <Twitter className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
              <Link href="#" aria-label="Instagram">
                <Instagram className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
              <Link href="#" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">لینک‌های سریع</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products" className="text-muted-foreground hover:text-primary transition-colors">محصولات</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">درباره ما</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">تماس با ما</Link></li>
              <li><Link href="/faq" className="text-muted-foreground hover:text-primary transition-colors">سوالات متداول</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">پشتیبانی</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/shipping" className="text-muted-foreground hover:text-primary transition-colors">قوانین ارسال</Link></li>
              <li><Link href="/returns" className="text-muted-foreground hover:text-primary transition-colors">بازگشت کالا</Link></li>
              <li><Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">حریم خصوصی</Link></li>
              <li><Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors">شرایط استفاده</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">عضویت در خبرنامه</h3>
            <p className="text-sm text-muted-foreground mb-4">از آخرین تخفیف‌ها و محصولات جدید باخبر شوید.</p>
            <form className="flex space-x-2">
              <Input type="email" placeholder="ایمیل شما" className="flex-1" dir="rtl" />
              <Button type="submit" size="icon" aria-label="Subscribe to newsletter">
                <Send className="h-5 w-5" />
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} IraniMarket. تمام حقوق محفوظ است.
          </p>
        </div>
      </div>
    </footer>
  );
}
