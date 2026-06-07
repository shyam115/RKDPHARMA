import { PublicLayout } from "@/components/layout/PublicLayout";
import { useGetProduct, getGetProductQueryKey, useGetProducts, getGetProductsQueryKey } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, FileText, Package, CheckCircle2, Pill } from "lucide-react";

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
          <Skeleton className="h-10 w-32 mb-10 bg-slate-100" />
          <div className="grid lg:grid-cols-2 gap-16">
            <Skeleton className="h-[500px] w-full bg-slate-100 rounded-none border border-slate-200" />
            <div className="space-y-6">
              <Skeleton className="h-12 w-3/4 bg-slate-100" />
              <Skeleton className="h-6 w-1/4 bg-slate-100" />
              <Skeleton className="h-40 w-full bg-slate-100" />
              <div className="grid grid-cols-2 gap-6">
                <Skeleton className="h-32 w-full bg-slate-100" />
                <Skeleton className="h-32 w-full bg-slate-100" />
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
        <div className="container mx-auto px-4 py-32 text-center max-w-lg">
          <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
            <Package className="h-10 w-10 text-slate-300" />
          </div>
          <h2 className="text-3xl font-bold mb-4 text-slate-900 tracking-tight">Product Not Found</h2>
          <p className="text-slate-500 mb-10 text-lg font-light leading-relaxed">The medication you are looking for does not exist or may have been removed from our catalog.</p>
          <Button asChild className="bg-primary hover:bg-primary/90 text-white rounded-none px-8 h-12 text-base font-semibold">
            <Link href="/products">Return to Catalog</Link>
          </Button>
        </div>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <div className="bg-slate-50 py-6 border-b border-slate-200">
        <div className="container mx-auto px-4">
          <Button variant="ghost" asChild className="text-slate-500 hover:text-primary hover:bg-primary/5 rounded-none font-medium pl-0 h-auto py-2 group">
            <Link href="/products"><ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" /> Back to Catalog</Link>
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-24">
          <div className="bg-white border border-slate-200 p-12 flex items-center justify-center shadow-xl h-[400px] lg:h-[600px] sticky top-28">
            {product.imageUrl ? (
              <img src={product.imageUrl} alt={product.name} className="max-w-full max-h-full object-contain mix-blend-multiply" />
            ) : (
              <div className="w-48 h-48 rounded-full bg-slate-50 flex items-center justify-center border-4 border-slate-100 shadow-inner">
                <Pill className="h-20 w-20 text-slate-200" />
              </div>
            )}
          </div>
          
          <div className="pt-4">
            <div className="inline-block px-3 py-1 bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-wider mb-6">
              {product.category}
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4 tracking-tight leading-tight">{product.name}</h1>
            
            <div className="flex items-center gap-3 mb-10 pb-8 border-b border-slate-100">
              <span className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Manufacturer</span>
              <span className="text-lg font-bold text-primary">{product.brandName}</span>
            </div>
            
            <div className="prose prose-lg prose-slate text-slate-600 font-light leading-relaxed mb-12">
              <p>{product.description || "Detailed medical description is currently unavailable for this product. Please contact our team for specific technical information."}</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 mb-12">
              <div className="bg-slate-50 p-6 border border-slate-100 relative overflow-hidden group hover:border-primary/20 transition-colors">
                <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 rounded-bl-[50px] -z-10 group-hover:scale-110 transition-transform"></div>
                <div className="flex items-center gap-3 text-primary font-bold mb-3 uppercase tracking-wider text-sm">
                  <FileText className="h-5 w-5" /> Composition
                </div>
                <p className="text-slate-700 font-medium leading-relaxed">{product.composition}</p>
              </div>
              <div className="bg-slate-50 p-6 border border-slate-100 relative overflow-hidden group hover:border-secondary/20 transition-colors">
                <div className="absolute top-0 right-0 w-16 h-16 bg-secondary/5 rounded-bl-[50px] -z-10 group-hover:scale-110 transition-transform"></div>
                <div className="flex items-center gap-3 text-secondary font-bold mb-3 uppercase tracking-wider text-sm">
                  <Package className="h-5 w-5" /> Packaging
                </div>
                <p className="text-slate-700 font-medium leading-relaxed">{product.packaging || "Standard Commercial Packaging"}</p>
              </div>
            </div>

            {product.benefits && (
              <div className="mb-12 bg-white p-8 border border-emerald-100 shadow-sm">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-3 text-slate-900 tracking-tight">
                  <CheckCircle2 className="h-6 w-6 text-emerald-500" /> Key Benefits & Indications
                </h3>
                <p className="text-slate-600 leading-relaxed font-light">{product.benefits}</p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="flex-1 bg-primary hover:bg-primary/90 text-white h-14 text-lg font-bold rounded-none">
                <Link href="/contact">Inquire for Bulk Order</Link>
              </Button>
              {product.pdfUrl && (
                <Button size="lg" variant="outline" asChild className="flex-1 border-2 border-slate-200 text-slate-600 hover:border-primary hover:text-primary hover:bg-transparent h-14 text-lg font-bold rounded-none transition-colors">
                  <a href={product.pdfUrl} target="_blank" rel="noopener noreferrer">Download Info PDF</a>
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts?.data && relatedProducts.data.filter(p => p.id !== product.id).length > 0 && (
          <div className="pt-20 border-t border-slate-200">
            <div className="flex flex-col sm:flex-row justify-between items-end gap-6 mb-12">
              <div>
                <div className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-xs font-bold uppercase tracking-wider mb-4">
                  Similar Items
                </div>
                <h3 className="text-3xl font-bold text-slate-900 tracking-tight">Related Products</h3>
              </div>
              <Button variant="link" asChild className="text-primary hover:text-primary font-semibold p-0">
                <Link href={`/products?category=${encodeURIComponent(product.category)}`}>View all in {product.category}</Link>
              </Button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.data.filter(p => p.id !== product.id).slice(0, 4).map(rp => (
                <Link key={rp.id} href={`/products/${rp.id}`}>
                  <div className="bg-white border border-slate-200 hover:border-primary/40 hover:shadow-xl transition-all group flex flex-col h-full">
                    <div className="h-40 bg-slate-50 flex items-center justify-center p-6 border-b border-slate-100 group-hover:bg-primary/5 transition-colors">
                      {rp.imageUrl ? (
                        <img src={rp.imageUrl} alt={rp.name} className="w-full h-full object-contain mix-blend-multiply" />
                      ) : (
                        <Pill className="w-12 h-12 text-slate-200 group-hover:text-primary/30 transition-colors" />
                      )}
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h4 className="font-bold text-lg mb-2 text-slate-900 group-hover:text-primary transition-colors">{rp.name}</h4>
                      <p className="text-sm text-slate-500 mb-6 flex-1 line-clamp-2 leading-relaxed">{rp.composition}</p>
                      <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Manufacturer</span>
                        <span className="text-sm font-bold text-primary">{rp.brandName}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </PublicLayout>
  );
}
