import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { Product } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const placeholderImage = PlaceHolderImages.find(p => p.id === product.images[0]) ?? { imageUrl: "https://picsum.photos/seed/placeholder/400/400", imageHint: 'product image'};

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price);
  };

  return (
    <Card className="w-full max-w-sm overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardContent className="p-0">
        <div className="relative">
          <Link href={`/products/${product.id}`}>
            <Image
              src={placeholderImage.imageUrl}
              alt={product.name}
              width={400}
              height={400}
              className="object-cover w-full h-64"
              data-ai-hint={placeholderImage.imageHint}
            />
          </Link>
          {product.originalPrice && (
            <Badge variant="destructive" className="absolute top-3 right-3">
              تخفیف
            </Badge>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 left-2 bg-background/70 rounded-full hover:bg-background"
          >
            <Heart className="h-5 w-5 text-muted-foreground" />
          </Button>
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold truncate mb-2">
            <Link href={`/products/${product.id}`}>{product.name}</Link>
          </h3>
          <p className="text-sm text-muted-foreground mb-4 h-10 overflow-hidden">{product.category}</p>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <span className="ml-1 text-sm text-muted-foreground">({product.rating})</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-lg font-bold text-primary">{formatPrice(product.price)} تومان</span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
              )}
            </div>
          </div>
          <Button className="w-full" asChild>
            <Link href="/checkout">
              <ShoppingCart className="ml-2 h-5 w-5" />
              افزودن به سبد خرید
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
