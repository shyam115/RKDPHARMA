import { PublicLayout } from "@/components/layout/PublicLayout";
import { useGetProducts, getGetProductsQueryKey } from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Search, Filter, Loader2, Pill } from "lucide-react";

function ProductImage({ imageUrl, name }: { imageUrl: string | null; name: string }) {
  const [error, setError] = useState(false);
  return (
    <div className="h-48 bg-slate-50 flex items-center justify-center p-6 border-b border-slate-100 group-hover:bg-primary/5 transition-colors">
      {imageUrl && !error ? (
        <img
          src={imageUrl}
          alt={name}
          onError={() => setError(true)}
          className="w-full h-full object-contain mix-blend-multiply"
        />
      ) : (
        <Pill className="w-20 h-20 text-slate-200 group-hover:text-primary/30 transition-colors" />
      )}
    </div>
  );
}

export default function Products() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const { data: productsPage, isLoading } = useGetProducts({
    search: search || undefined,
    category: category !== "all" ? category : undefined,
    limit: 40
  }, {
    query: {
      queryKey: getGetProductsQueryKey({ search, category, limit: 40 })
    }
  });

  return (
    <PublicLayout>
      <div className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-block px-3 py-1 rounded-full glass-dark text-secondary text-sm font-bold uppercase tracking-wider mb-6">
            Inventory
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Product Catalog</h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto font-light">Browse our comprehensive range of life-saving drugs, antibiotics, and specialty injections from WHO-GMP certified manufacturers.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Filters */}
        <div className="glass bg-white p-6 border border-slate-200 mb-12 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <Input 
              placeholder="Search medicines, brand names, compositions..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 h-12 bg-slate-50 border-slate-200 text-lg"
            />
          </div>
          <div className="w-full md:w-72">
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="h-12 bg-slate-50 border-slate-200 text-lg">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Antibiotics">Antibiotics</SelectItem>
                <SelectItem value="Emergency Medicines">Emergency Medicines</SelectItem>
                <SelectItem value="Life Saving Drugs">Life Saving Drugs</SelectItem>
                <SelectItem value="Specialty Injections">Specialty Injections</SelectItem>
                <SelectItem value="Critical Care Medicines">Critical Care Medicines</SelectItem>
                <SelectItem value="ICU Medicines">ICU Medicines</SelectItem>
                <SelectItem value="Anaesthesia Products">Anaesthesia Products</SelectItem>
                <SelectItem value="Anti Infectives">Anti Infectives</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="text-slate-500 font-medium">Loading inventory...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productsPage?.data?.map(product => (
              <div key={product.id} className="bg-white border border-slate-200 hover:border-primary/40 hover:shadow-xl transition-all group flex flex-col h-full relative">
                {product.featured && (
                  <div className="absolute top-4 right-4 z-10 bg-secondary text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
                    Featured
                  </div>
                )}
                <ProductImage imageUrl={product.imageUrl ?? null} name={product.name} />
                <div className="p-6 flex-1 flex flex-col">
                  <div className="text-xs font-bold text-secondary uppercase tracking-wider mb-2">{product.category}</div>
                  <h3 className="font-bold text-xl mb-2 text-slate-900 group-hover:text-primary transition-colors">{product.name}</h3>
                  <p className="text-sm text-slate-500 mb-6 flex-1 line-clamp-3 leading-relaxed">{product.composition}</p>
                  
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto mb-6">
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Manufacturer</span>
                    <span className="text-sm font-bold text-primary">{product.brandName}</span>
                  </div>
                  
                  <Button asChild variant="outline" className="w-full border-2 border-primary text-primary group-hover:bg-primary group-hover:text-white rounded-none font-semibold transition-all">
                    <Link href={`/products/${product.id}`}>View Details</Link>
                  </Button>
                </div>
              </div>
            ))}
            
            {(!productsPage?.data || productsPage.data.length === 0) && (
              <div className="col-span-full flex flex-col items-center justify-center py-32 text-center bg-slate-50 border border-dashed border-slate-300">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
                  <Filter className="h-10 w-10 text-slate-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">No products found</h3>
                <p className="text-slate-500 mb-6">Try adjusting your search or category filters.</p>
                <Button onClick={() => { setSearch(""); setCategory("all"); }} className="bg-primary text-white rounded-none px-8 font-semibold">
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </PublicLayout>
  );
}
