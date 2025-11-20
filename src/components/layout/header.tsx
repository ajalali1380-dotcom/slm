import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Search, ShoppingCart, Heart, User } from 'lucide-react';
import { Logo } from '../icons/logo';

const navLinks = [
  { href: '/', label: 'خانه' },
  { href: '/products', label: 'محصولات' },
  { href: '/blog', label: 'وبلاگ' },
  { href: '/about', label: 'درباره ما' },
  { href: '/contact', label: 'تماس با ما' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo />
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-foreground/80 text-foreground/60 ml-6"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Toggle Navigation"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full max-w-xs">
            <div className="flex flex-col h-full">
              <div className="p-4 border-b">
                <Link href="/" className="flex items-center">
                  <Logo />
                </Link>
              </div>
              <nav className="flex-grow p-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block py-2 text-lg"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="p-4 border-t">
                  <Link href="/login" className="w-full">
                     <Button variant="outline" className="w-full">ورود / ثبت‌نام</Button>
                  </Link>
              </div>
            </div>
          </SheetContent>
        </Sheet>

        <div className="flex flex-1 items-center justify-end space-x-2">
            <div className="relative flex-1 max-w-sm ml-4">
                <Input
                    type="search"
                    placeholder="جستجوی محصولات..."
                    className="w-full rounded-full pr-10"
                    dir="rtl"
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>
          <div className="flex items-center space-x-1">
            <Button variant="ghost" size="icon" aria-label="Wishlist">
              <Heart className="h-6 w-6" />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Cart">
              <ShoppingCart className="h-6 w-6" />
            </Button>
            <div className="hidden md:flex">
                <Link href="/login">
                    <Button variant="ghost" size="icon" aria-label="User Account">
                    <User className="h-6 w-6" />
                    </Button>
                </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
