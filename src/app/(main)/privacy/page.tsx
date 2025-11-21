import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';

export default function PrivacyPage() {
  return (
    <div className="container py-8 md:py-12 px-4 md:px-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">خانه</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>حریم خصوصی</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="prose max-w-none mt-6">
        <h1 className="text-3xl font-headline">سیاست حریم خصوصی</h1>
        <p>
          ما در IraniMarket به حریم خصوصی شما احترام می‌گذاریم و متعهد به حفاظت از اطلاعات شخصی شما هستیم. این سند توضیح می‌دهد که چه اطلاعاتی را جمع‌آوری می‌کنیم و چگونه از آن‌ها استفاده می‌کنیم.
        </p>
        <h2>اطلاعات جمع‌آوری شده</h2>
        <p>
          هنگام ثبت‌نام و ثبت سفارش، اطلاعاتی مانند نام، آدرس ایمیل، شماره تماس و آدرس پستی شما را جمع‌آوری می‌کنیم. این اطلاعات صرفاً برای پردازش سفارشات و بهبود تجربه خرید شما استفاده می‌شود.
        </p>
        <h2>امنیت اطلاعات</h2>
        <p>
          ما از پروتکل‌های امنیتی استاندارد برای حفاظت از اطلاعات شما استفاده می‌کنیم. اطلاعات شما هرگز با شخص ثالثی به اشتراک گذاشته نخواهد شد، مگر با حکم قانونی.
        </p>
        <h2>کوکی‌ها</h2>
        <p>
          وبسایت ما از کوکی‌ها برای بهبود عملکرد و شخصی‌سازی تجربه شما استفاده می‌کند. شما می‌توانید تنظیمات کوکی‌ها را در مرورگر خود تغییر دهید.
        </p>
      </div>
    </div>
  );
}
