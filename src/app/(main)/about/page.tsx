import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';

export default function AboutPage() {
  const aboutImage1 = getPlaceholderImage('16');
  const aboutImage2 = getPlaceholderImage('17');

  return (
    <div className="container py-8 md:py-12 px-4 md:px-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">خانه</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>درباره ما</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="mt-6 space-y-12">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-headline text-primary">داستان IraniMarket</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            ما پلی هستیم میان هنرمندان و صنعتگران ایرانی و شما که به دنبال اصالت و زیبایی هستید.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-headline mb-4">ماموریت ما</h2>
            <p className="text-muted-foreground leading-relaxed">
              در IraniMarket، ما به دنبال کشف و معرفی گنجینه‌های پنهان هنر و فرهنگ غنی ایران هستیم. ما با سفر به نقاط مختلف کشور، بهترین و باکیفیت‌ترین محصولات دست‌ساز و سنتی را از هنرمندان محلی جمع‌آوری کرده و آن‌ها را به صورت آنلاین در اختیار شما قرار می‌دهیم. ما معتقدیم که هر محصول، داستانی برای گفتن دارد و خرید شما نه تنها یک کالا، بلکه حمایتی از یک هنرمند و یک فرهنگ است.
            </p>
          </div>
          {aboutImage1 && (
            <Image
              src={aboutImage1.imageUrl}
              alt="Persian artisan working"
              width={600}
              height={400}
              className="rounded-lg object-cover"
              data-ai-hint={aboutImage1.imageHint}
            />
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {aboutImage2 && (
            <Image
              src={aboutImage2.imageUrl}
              alt="Beautiful Persian rug"
              width={600}
              height={400}
              className="rounded-lg object-cover order-last md:order-first"
              data-ai-hint={aboutImage2.imageHint}
            />
          )}
          <div>
            <h2 className="text-3xl font-headline mb-4">چشم‌انداز ما</h2>
            <p className="text-muted-foreground leading-relaxed">
              ما رویای روزی را در سر می‌پرورانیم که هنر و صنایع دستی ایرانی در هر خانه‌ای در سراسر جهان جایگاه ویژه‌ای داشته باشد. IraniMarket تلاش می‌کند تا با ارائه محصولاتی با کیفیت، تجربه‌ی خریدی لذت‌بخش و معرفی فرهنگ اصیل ایرانی، به بزرگترین و معتبرترین مرجع آنلاین محصولات ایرانی تبدیل شود.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
