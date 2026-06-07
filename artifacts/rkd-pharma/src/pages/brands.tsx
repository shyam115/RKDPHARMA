import { useState } from "react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { useGetBrands, getGetBrandsQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { ShieldCheck, Award } from "lucide-react";
import type { Brand } from "@workspace/api-client-react";

function BrandCard({ brand }: { brand: Brand }) {
  const [imgError, setImgError] = useState(false);

  const initial = brand.name.charAt(0).toUpperCase();

  return (
    <div className="bg-white p-6 border border-slate-200 hover:border-primary/40 hover:shadow-xl transition-all group flex flex-col items-center justify-center text-center min-h-[200px] relative overflow-hidden">
      <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <ShieldCheck className="w-4 h-4 text-secondary" />
      </div>

      <div className="w-24 h-24 mb-6 flex items-center justify-center">
        {brand.logoUrl && !imgError ? (
          <img
            src={brand.logoUrl}
            alt={brand.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-contain mix-blend-multiply filter grayscale group-hover:grayscale-0 transition-all duration-300"
          />
        ) : (
          <div className="w-20 h-20 rounded-full bg-primary/8 flex items-center justify-center text-3xl font-bold text-primary border-2 border-primary/20 group-hover:border-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
            {initial}
          </div>
        )}
      </div>

      <h3 className="font-bold text-slate-900 group-hover:text-primary transition-colors text-sm md:text-base">{brand.name}</h3>
      {brand.productCount > 0 && (
        <div className="mt-3 px-3 py-1 bg-slate-50 text-slate-500 text-xs font-semibold rounded-full group-hover:bg-primary/5 group-hover:text-primary transition-colors">
          {brand.productCount} Products
        </div>
      )}
    </div>
  );
}

export default function Brands() {
  const { data: brands, isLoading } = useGetBrands({
    query: { queryKey: getGetBrandsQueryKey() }
  });

  return (
    <PublicLayout>
      <div className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1585435557343-3b092031a831?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-block px-3 py-1 rounded-full glass-dark text-secondary text-sm font-bold uppercase tracking-wider mb-6">
            Our Network
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Trusted Manufacturing Partners</h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">We exclusively partner with WHO-GMP certified pharmaceutical manufacturers to bring you safe, reliable, and high-quality life-saving medicines.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mb-6">
            <Award className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Quality Assured Network</h2>
          <div className="w-16 h-1 bg-secondary mx-auto"></div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <Skeleton key={i} className="h-48 w-full bg-slate-100" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {brands?.map(brand => (
              <BrandCard key={brand.id} brand={brand} />
            ))}

            {(!brands || brands.length === 0) && (
              <div className="col-span-full flex flex-col items-center justify-center py-20 text-center bg-slate-50 border border-dashed border-slate-300">
                <ShieldCheck className="h-12 w-12 text-slate-300 mb-4" />
                <p className="text-xl text-slate-500 font-medium">Brand directory is currently being updated.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </PublicLayout>
  );
}
