import { PublicLayout } from "@/components/layout/PublicLayout";
import { useGetBrands, getGetBrandsQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { ShieldCheck } from "lucide-react";

export default function Brands() {
  const { data: brands, isLoading } = useGetBrands({
    query: { queryKey: getGetBrandsQueryKey() }
  });

  return (
    <PublicLayout>
      <div className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Our Trusted Brands</h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">We partner with the world's leading pharmaceutical manufacturers to bring you safe, reliable, and high-quality medicines.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-center gap-3 mb-12">
          <ShieldCheck className="h-8 w-8 text-secondary" />
          <h2 className="text-2xl font-bold text-slate-900">WHO-GMP Certified Partners</h2>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <Skeleton key={i} className="h-32 w-full rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {brands?.map(brand => (
              <div key={brand.id} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all text-center group flex flex-col items-center justify-center min-h-[160px]">
                <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4 text-2xl font-bold text-slate-400 group-hover:text-primary group-hover:scale-110 transition-all border border-slate-200">
                  {brand.name.charAt(0)}
                </div>
                <h3 className="font-semibold text-slate-800">{brand.name}</h3>
                {brand.productCount > 0 && (
                  <p className="text-xs text-slate-500 mt-2">{brand.productCount} Products</p>
                )}
              </div>
            ))}
            
            {(!brands || brands.length === 0) && (
              <div className="col-span-full text-center py-20 text-slate-500">
                <p className="text-lg">Brand directory is being updated.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </PublicLayout>
  );
}
