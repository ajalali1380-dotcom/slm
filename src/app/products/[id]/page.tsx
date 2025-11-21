import Image from 'next/image';
import { notFound } from 'next/navigation';
import { mockProducts } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Star, ShoppingCart, Heart, Minus, Plus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Link from 'next/link';

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = mockProducts.find(p => p.id === params.id);

  if (!product) {
    notFound();
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price);
  };
  
  const productImages = product.images.map(id => getPlaceholderImage(id)!).filter(Boolean);

  return (
    <div className="container py-8 md:py-12 px-4 md:px-6">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        {/* Image Gallery */}
        <div className="md:sticky md:top-24 h-max">
            <Carousel>
            <CarouselContent>
                {productImages.map((image, index) => (
                <CarouselItem key={index}>
                    <Card className="overflow-hidden">
                    <CardContent className="p-0">
                        <Image
                        src={image.imageUrl}
                        alt={`${product.name} - تصویر ${index + 1}`}
                        width={800}
                        height={800}
                        className="w-full h-auto object-cover aspect-square"
                        data-ai-hint={image.imageHint}
                        />
                    </CardContent>
                    </Card>
                </CarouselItem>
                ))}
            </CarouselContent>
            <div className="flex justify-center items-center gap-4 mt-4">
              <CarouselNext className="relative -right-0 top-0 translate-y-0" />
              <CarouselPrevious className="relative -left-0 top-0 translate-y-0" />
            </div>
            </Carousel>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-headline">{product.name}</h1>
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < Math.round(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                ))}
                <span className="mr-2 text-sm text-muted-foreground">({product.reviewCount} نظر)</span>
              </div>
              <Badge variant={product.stock > 0 ? 'secondary' : 'destructive'}>
                {product.stock > 0 ? 'موجود در انبار' : 'ناموجود'}
              </Badge>
            </div>
          </div>
          <Separator />
          <div className="flex items-baseline space-x-4">
            <span className="text-4xl font-bold text-primary">{formatPrice(product.price)} تومان</span>
            {product.originalPrice && (
              <span className="text-xl text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          
          {product.variants?.color && (
            <div className="space-y-2">
              <h3 className="text-sm font-medium">رنگ:</h3>
              <div className="flex items-center gap-2">
                {product.variants.color.map(color => (
                  <Button key={color.name} variant="outline" size="icon" className="w-8 h-8 rounded-full" title={color.name}>
                    <span className="w-6 h-6 rounded-full border" style={{ backgroundColor: color.hex }}></span>
                  </Button>
                ))}
              </div>
            </div>
          )}

          {product.variants?.size && (
            <div className="space-y-2">
              <h3 className="text-sm font-medium">اندازه:</h3>
              <div className="flex flex-wrap items-center gap-2">
                {product.variants.size.map(size => (
                  <Button key={size} variant="outline">{size}</Button>
                ))}
              </div>
            </div>
          )}
          
          <Separator />

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex items-center gap-2 border rounded-md p-2">
                <Button variant="ghost" size="icon"><Plus className="w-4 h-4" /></Button>
                <span className="w-8 text-center font-bold">1</span>
                <Button variant="ghost" size="icon"><Minus className="w-4 h-4" /></Button>
            </div>
            <Button size="lg" className="flex-1 h-14 text-lg" asChild>
                <Link href="/checkout">
                    <ShoppingCart className="ml-2 w-5 h-5" />
                    افزودن به سبد خرید
                </Link>
            </Button>
            <Button variant="outline" size="icon" className="w-14 h-14" aria-label="Add to wishlist">
                <Heart className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="pt-12">
        <Tabs defaultValue="description" className="w-full">
            <TabsList className="h-auto flex-wrap">
                <TabsTrigger value="description">توضیحات تکمیلی</TabsTrigger>
                <TabsTrigger value="specifications">مشخصات</TabsTrigger>
                <TabsTrigger value="reviews">نظرات کاربران ({product.reviewCount})</TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="py-6">
              <Card>
                <CardContent className="pt-6">
                    <div className="prose prose-lg max-w-none text-foreground/80 text-center">
                    <p>زعفران سرگل ممتاز قائنات، نگین سرخ خراسان، با دقت فراوان از بهترین مزارع زعفران دستچین شده است. این محصول که به آن طلای سرخ نیز می‌گویند، به دلیل کیفیت بی‌نظیر، قدرت رنگ‌دهی بالا و عطر و طعم استثنایی، شهرت جهانی دارد.</p>
                    <p>ما تضمین می‌کنیم که محصولی ۱۰۰٪ خالص و طبیعی، بدون هیچ‌گونه مواد افزودنی، به دست شما می‌رسد. این زعفران برای طعم‌دار کردن انواع غذاهای ایرانی، دسرها، و نوشیدنی‌ها گزینه‌ای ایده‌آل است و تجربه‌ای فراموش‌نشدنی از آشپزی ایرانی را برای شما به ارمغان می‌آورد.</p>
                    </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="specifications" className="py-6">
                <Card>
                    <CardContent className="pt-6">
                        <dl className="grid grid-cols-2 gap-4">
                            <dt>برند</dt><dd>{product.brand}</dd>
                            <dt>دسته بندی</dt><dd>{product.category}</dd>
                            <dt>وزن</dt><dd>۲۰۰ گرم</dd>
                            <dt>کشور سازنده</dt><dd>ایران</dd>
                        </dl>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="reviews" className="py-6">
                <p>در حال حاضر نظری برای این محصول ثبت نشده است.</p>
            </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
