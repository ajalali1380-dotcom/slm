import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';

export default function ShippingPage() {
  return (
    <div className="container py-8 md:py-12 px-4 md:px-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">خانه</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>قوانین ارسال</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="prose max-w-none mt-6">
        <h1 className="text-3xl font-headline">قوانین ارسال</h1>
        <p>
          ما در IraniMarket تمام تلاش خود را می‌کنیم تا سفارشات شما در سریع‌ترین زمان ممکن و با بهترین کیفیت بسته‌بندی به دستتان برسد.
        </p>
        <h2>زمان‌بندی ارسال</h2>
        <ul>
          <li><strong>تهران:</strong> سفارشات ثبت شده تا قبل از ساعت ۱۲ ظهر، در همان روز یا روز کاری بعد ارسال می‌شوند. زمان تحویل بین ۱ تا ۲ روز کاری است.</li>
          <li><strong>سایر شهرها:</strong> ارسال از طریق پست پیشتاز انجام می‌شود و زمان تحویل بین ۳ تا ۵ روز کاری متغیر است.</li>
        </ul>
        <h2>هزینه ارسال</h2>
        <p>هزینه ارسال بر اساس وزن مرسوله و شهر مقصد، به صورت خودکار در مرحله تسویه حساب محاسبه و نمایش داده می‌شود. برای خریدهای بالای ۵۰۰ هزار تومان، ارسال رایگان خواهد بود.</p>
        <h2>نکات مهم</h2>
        <p>لطفا در هنگام ثبت سفارش، اطلاعات آدرس و کدپستی خود را با دقت وارد نمایید. در صورت بروز هرگونه مشکل در فرآیند ارسال، تیم پشتیبانی ما با شما تماس خواهد گرفت.</p>
      </div>
    </div>
  );
}
