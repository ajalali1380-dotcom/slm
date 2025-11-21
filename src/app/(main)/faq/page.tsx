import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function FAQPage() {
  const faqs = [
    {
      question: 'چگونه می‌توانم سفارش خود را ثبت کنم؟',
      answer: 'برای ثبت سفارش، محصول مورد نظر خود را به سبد خرید اضافه کرده و سپس با کلیک روی دکمه تسویه حساب، اطلاعات خود را وارد و پرداخت را نهایی کنید.',
    },
    {
      question: 'زمان ارسال سفارش‌ها چقدر است؟',
      answer: 'سفارشات در تهران طی ۱ تا ۲ روز کاری و در سایر شهرها طی ۳ تا ۵ روز کاری به دست شما خواهد رسید.',
    },
    {
      question: 'آیا امکان بازگشت کالا وجود دارد؟',
      answer: 'بله، شما می‌توانید تا ۷ روز پس از دریافت کالا، در صورت عدم رضایت، آن را مطابق با قوانین بازگشت کالا، مرجوع نمایید.',
    },
    {
      question: 'چگونه می‌توانم وضعیت سفارش خود را پیگیری کنم؟',
      answer: 'پس از ارسال سفارش، کد رهگیری پستی برای شما از طریق پیامک ارسال می‌شود. همچنین می‌توانید با مراجعه به حساب کاربری خود از وضعیت سفارش مطلع شوید.',
    },
  ];

  return (
    <div className="container py-8 md:py-12 px-4 md:px-6">
       <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">خانه</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>سوالات متداول</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="max-w-3xl mx-auto mt-6">
        <h1 className="text-center text-3xl md:text-4xl font-headline mb-8">سوالات متداول</h1>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-lg">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
