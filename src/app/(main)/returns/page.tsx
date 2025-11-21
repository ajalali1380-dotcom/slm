import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';

export default function ReturnsPage() {
  return (
    <div className="container py-8 md:py-12 px-4 md:px-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">خانه</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>بازگشت کالا</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="prose max-w-none mt-6">
        <h1 className="text-3xl font-headline">سیاست بازگشت کالا</h1>
        <p>
          رضایت شما اولویت ماست. اگر به هر دلیلی از خرید خود راضی نیستید، می‌توانید تا ۷ روز پس از دریافت کالا، آن را بازگردانید.
        </p>
        <h2>شرایط بازگشت کالا</h2>
        <ul>
          <li>کالا باید در شرایط اولیه و بدون هیچ‌گونه آسیب‌دیدگی باشد.</li>
          <li>بسته‌بندی اصلی محصول باید سالم و بدون پارگی باشد.</li>
          <li>محصولات بهداشتی و خوراکی به دلیل مسائل بهداشتی قابل بازگشت نیستند، مگر در صورت وجود نقص.</li>
        </ul>
        <h2>فرآیند بازگشت</h2>
        <p>برای بازگرداندن کالا، لطفاً ابتدا با تیم پشتیبانی ما تماس گرفته و درخواست خود را ثبت کنید. پس از تایید، می‌توانید کالا را به آدرس ما ارسال نمایید. هزینه بازگشت کالا در صورت وجود نقص یا مغایرت با سفارش، بر عهده IraniMarket خواهد بود.</p>
      </div>
    </div>
  );
}
