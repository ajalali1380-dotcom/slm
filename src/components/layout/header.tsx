import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Search, ShoppingCart, Heart, User } from 'lucide-react';
import { Logo } from '../icons/logo';

const navLinks = [
  { href: '/', label: 'خانه' },
  { href: '/products', label: 'محصولات' },
  { href: 'https://studio.firebase.google.com/project/iranimarket-8aa35/prototyper', label: 'وبلاگ' },
  { href: '/about', label: 'درباره ما' },
  { href: '/contact', label: 'تماس با ما' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        {/* Mobile Menu & Logo */}
        <div className="flex items-center md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="mr-2"
                aria-label="Toggle Navigation"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-xs p-0">
              <div className="flex flex-col h-full">
                <div className="p-4 border-b">
                  <Link href="/" className="flex items-center space-x-2">
                    <Logo className="h-10" />
                    <span className="font-bold text-lg">IraniMarket</span>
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
        </div>

        {/* Desktop Logo & Nav */}
        <div className="mr-4 hidden md:flex md:flex-1">
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.slice(0, 2).map((link) => (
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

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <Link href="/" className="flex items-center space-x-2">
                <Logo className="h-10" />
            </Link>
        </div>

        <div className="hidden md:flex flex-1 justify-end">
            <nav className="flex items-center space-x-6 text-sm font-medium">
                {navLinks.slice(2).map((link) => (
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

        {/* Icons */}
        <div className="flex flex-1 md:flex-none items-center justify-end space-x-1">
          <div className="flex items-center space-x-1">
            <Button variant="ghost" size="icon" aria-label="Search" className="md:hidden">
              <Search className="h-6 w-6" />
            </Button>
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
