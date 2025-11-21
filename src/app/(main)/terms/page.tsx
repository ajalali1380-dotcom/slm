import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';

export default function TermsPage() {
  return (
    <div className="container py-8 md:py-12 px-4 md:px-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">خانه</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>شرایط استفاده</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="prose max-w-none mt-6">
        <h1 className="text-3xl font-headline">شرایط و قوانین استفاده</h1>
        <p>
          استفاده شما از وب‌سایت IraniMarket به منزله پذیرش کامل شرایط و قوانین زیر است.
        </p>
        <h2>مالکیت معنوی</h2>
        <p>
          کلیه محتوای این وب‌سایت، از جمله متن‌ها، تصاویر، لوگوها و طراحی‌ها، متعلق به IraniMarket بوده و هرگونه کپی‌برداری بدون اجازه کتبی، پیگرد قانونی خواهد داشت.
        </p>
        <h2>حساب کاربری</h2>
        <p>
          کاربران مسئول حفظ محرمانگی اطلاعات حساب کاربری و رمز عبور خود هستند. تمام فعالیت‌هایی که تحت حساب کاربری شما انجام می‌شود، به عهده شما خواهد بود.
        </p>
        <h2>ثبت سفارش</h2>
        <p>
          پس از ثبت سفارش، یک ایمیل تایید برای شما ارسال خواهد شد. این ایمیل به منزله نهایی شدن خرید نیست و IraniMarket حق لغو سفارش را در صورت اتمام موجودی یا بروز خطا در قیمت‌گذاری، برای خود محفوظ می‌دارد.
        </p>
      </div>
    </div>
  );
}
