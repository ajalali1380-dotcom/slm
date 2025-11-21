import { notFound } from 'next/navigation';
import { mockCategories, mockProducts } from '@/lib/data';
import { ProductCard } from '@/components/shared/product-card';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';

export default async function CategoryPage({ params }: { params: { id: string } }) {
  const category = mockCategories.find((c) => c.id === params.id);

  if (!category) {
    notFound();
  }

  const productsInCategory = mockProducts.filter(
    (product) => product.category === category.name
  );

  return (
    <div className="container py-8 md:py-12 px-4 md:px-6">
       <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">خانه</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/categories">دسته‌بندی‌ها</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{category.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="text-3xl md:text-4xl font-headline mt-6 mb-8">
        محصولات دسته: {category.name}
      </h1>

      {productsInCategory.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {productsInCategory.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-center text-muted-foreground">
          محصولی در این دسته‌بندی یافت نشد.
        </p>
      )}
    </div>
  );
}
