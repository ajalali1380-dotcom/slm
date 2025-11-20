import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { ChevronLeft } from 'lucide-react';
import { mockProducts, mockCategories } from '@/lib/data';
import { ProductCard } from '@/components/shared/product-card';
import CountdownTimer from '@/components/shared/countdown-timer';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function HomePage() {
  const heroImage = PlaceHolderImages.find(p => p.id === '15') ?? { imageUrl: "https://picsum.photos/seed/15/1920/1080", imageHint: 'persian market' };
  const flashSaleEndDate = new Date();
  flashSaleEndDate.setDate(flashSaleEndDate.getDate() + 3);

  return (
    <div className="space-y-12 md:space-y-16 lg:space-y-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] w-full flex items-center justify-center text-center text-white">
        <Image
          src={heroImage.imageUrl}
          alt="Vibrant Persian Market"
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 max-w-3xl p-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline mb-4 drop-shadow-lg">
            اصالت و زیبایی هنر ایرانی
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-xl mx-auto drop-shadow-md">
            کشف گنجینه‌های دست‌ساز و محصولات بی‌نظیر از سراسر ایران
          </p>
          <Button asChild size="lg">
            <Link href="/products">همین حالا خرید کنید</Link>
          </Button>
        </div>
      </section>

      {/* Flash Sale Section */}
      <section className="container">
        <div className="bg-card p-6 rounded-lg shadow-sm">
          <div className="flex flex-col md:flex-row items-center justify-between mb-6">
            <div className="text-center md:text-right mb-4 md:mb-0">
              <h2 className="text-3xl font-headline text-primary">فروش ویژه</h2>
              <p className="text-muted-foreground">این فرصت استثنایی را از دست ندهید!</p>
            </div>
            <CountdownTimer targetDate={flashSaleEndDate.toISOString()} />
          </div>
          <Carousel opts={{ align: "start", direction: "rtl" }}>
            <CarouselContent>
              {mockProducts.slice(0, 4).map((product) => (
                <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                  <div className="p-1">
                    <ProductCard product={product} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="right-4 left-auto -top-14 md:right-auto md:left-4" />
            <CarouselNext className="right-16 left-auto -top-14 md:right-auto md:left-16" />
          </Carousel>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="container">
        <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-headline">دسته‌بندی‌های محبوب</h2>
            <Button variant="ghost" asChild>
                <Link href="/categories">
                    مشاهده همه <ChevronLeft className="mr-2 h-4 w-4" />
                </Link>
            </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {mockCategories.map((category) => {
            const categoryImage = PlaceHolderImages.find(p => p.id === category.image) ?? { imageUrl: "https://picsum.photos/seed/cat/600/400", imageHint: 'category image'};
            return (
              <Link href={`/category/${category.id}`} key={category.id}>
                <Card className="overflow-hidden relative group">
                  <Image
                    src={categoryImage.imageUrl}
                    alt={category.name}
                    width={600}
                    height={400}
                    className="object-cover w-full h-48 transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={categoryImage.imageHint}
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <h3 className="text-2xl font-bold text-white font-headline">{category.name}</h3>
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="container pb-12">
        <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-headline">جدیدترین محصولات</h2>
            <Button variant="ghost" asChild>
                <Link href="/products">
                    مشاهده همه <ChevronLeft className="mr-2 h-4 w-4" />
                </Link>
            </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {mockProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
