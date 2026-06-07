import { PublicLayout } from "@/components/layout/PublicLayout";
import { useGetProduct, getGetProductQueryKey, useGetProducts, getGetProductsQueryKey } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, FileText, Package, CheckCircle2 } from "lucide-react";

export default function ProductDetail() {
  const params = useParams();
  const id = parseInt(params.id || "0", 10);

  const { data: product, isLoading } = useGetProduct(id, {
    query: {
      queryKey: getGetProductQueryKey(id),
      enabled: !!id,
    }
  });

  const { data: relatedProducts } = useGetProducts({
    category: product?.category,
    limit: 4
  }, {
    query: {
      queryKey: getGetProductsQueryKey({ category: product?.category, limit: 4 }),
      enabled: !!product?.category,
    }
  });

  if (isLoading) {
    return (
      <PublicLayout>
        <div className="container mx-auto px-4 py-16">
          <Skeleton className="h-8 w-32 mb-8" />
          <div className="grid md:grid-cols-2 gap-12">
            <Skeleton className="h-[400px] w-full rounded-2xl" />
            <div className="space-y-6">
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-32 w-full" />
              <div className="grid grid-cols-2 gap-4">
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
              </div>
            </div>
          </div>
        </div>
      </PublicLayout>
    );
  }

  if (!product) {
    return (
      <PublicLayout>
        <div className="container mx-auto px-4 py-24 text-center">
          <h2 className="text-3xl font-bold mb-4">Product Not Found</h2>
          <p className="text-slate-600 mb-8">The product you are looking for does not exist or has been removed.</p>
          <Button asChild>
            <Link href="/products">Back to Products</Link>
          </Button>
        </div>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <div className="bg-slate-50 py-8 border-b border-slate-200">
        <div className="container mx-auto px-4">
          <Button variant="ghost" asChild className="mb-4 -ml-4 text-slate-600">
            <Link href="/products"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Catalog</Link>
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="bg-white rounded-2xl border border-slate-200 p-12 flex items-center justify-center shadow-sm">
            {/* Placeholder for Product Image */}
            <div className="w-48 h-48 bg-slate-100 rounded-full flex items-center justify-center text-primary font-bold text-6xl shadow-inner border-8 border-white">
              {product.name.charAt(0)}
            </div>
          </div>
          
          <div>
            <div className="inline-block px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-semibold mb-4">
              {product.category}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">{product.name}</h1>
            <p className="text-lg text-slate-500 mb-6">By <span className="font-semibold text-slate-700">{product.brandName}</span></p>
            
            <div className="prose prose-slate max-w-none mb-8">
              <p>{product.description || "No description available."}</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="flex items-center gap-2 text-primary font-semibold mb-2">
                  <FileText className="h-5 w-5" /> Composition
                </div>
                <p className="text-sm text-slate-700">{product.composition}</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="flex items-center gap-2 text-primary font-semibold mb-2">
                  <Package className="h-5 w-5" /> Packaging
                </div>
                <p className="text-sm text-slate-700">{product.packaging || "Standard Packaging"}</p>
              </div>
            </div>

            {product.benefits && (
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <CheckCircle2 className="h-6 w-6 text-emerald-600" /> Key Benefits
                </h3>
                <p className="text-slate-700 leading-relaxed">{product.benefits}</p>
              </div>
            )}

            <div className="flex gap-4">
              <Button size="lg" asChild className="flex-1">
                <Link href="/contact">Inquire Now</Link>
              </Button>
              {product.pdfUrl && (
                <Button size="lg" variant="outline" asChild>
                  <a href={product.pdfUrl} target="_blank" rel="noopener noreferrer">Download PDF</a>
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts?.data && relatedProducts.data.length > 1 && (
          <div>
            <h3 className="text-2xl font-bold mb-8">Related Products</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.data.filter(p => p.id !== product.id).slice(0, 4).map(rp => (
                <div key={rp.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all group flex flex-col">
                  <div className="h-32 bg-slate-100 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-primary font-bold shadow-sm">
                      {rp.name.charAt(0)}
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <h4 className="font-bold text-md mb-1 group-hover:text-primary transition-colors">{rp.name}</h4>
                    <p className="text-xs text-slate-500 mb-4 line-clamp-1">{rp.composition}</p>
                    <Button asChild variant="outline" size="sm" className="w-full mt-auto">
                      <Link href={`/products/${rp.id}`}>View Details</Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </PublicLayout>
  );
}
