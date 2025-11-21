import Link from 'next/link';
import Image from 'next/image';
import { mockCategories } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Card } from '@/components/ui/card';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';

export default async function CategoriesPage() {
  return (
    <div className="container py-8 md:py-12 px-4 md:px-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">خانه</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>دسته‌بندی‌ها</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <h1 className="text-3xl md:text-4xl font-headline mt-6 mb-8">
        همه دسته‌بندی‌ها
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {mockCategories.map((category) => {
          const categoryImage = getPlaceholderImage(category.image)!;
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
    </div>
  );
}
