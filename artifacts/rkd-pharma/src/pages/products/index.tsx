import { PublicLayout } from "@/components/layout/PublicLayout";
import { useGetProducts, getGetProductsQueryKey } from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Search, Filter, Loader2 } from "lucide-react";

export default function Products() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const { data: productsPage, isLoading } = useGetProducts({
    search: search || undefined,
    category: category !== "all" ? category : undefined,
    limit: 20
  }, {
    query: {
      queryKey: getGetProductsQueryKey({ search, category, limit: 20 })
    }
  });

  return (
    <PublicLayout>
      <div className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Product Catalog</h1>
          <p className="text-slate-300 max-w-2xl mx-auto">Browse our comprehensive range of life-saving drugs, antibiotics, and specialty injections.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input 
              placeholder="Search medicines, compositions..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-white"
            />
          </div>
          <div className="w-full md:w-64">
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="bg-white">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Antibiotics">Antibiotics</SelectItem>
                <SelectItem value="Emergency Medicines">Emergency Medicines</SelectItem>
                <SelectItem value="Life Saving Drugs">Life Saving Drugs</SelectItem>
                <SelectItem value="Specialty Injections">Specialty Injections</SelectItem>
                <SelectItem value="Critical Care">Critical Care</SelectItem>
                <SelectItem value="ICU Medicines">ICU Medicines</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {productsPage?.data?.map(product => (
              <div key={product.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all group flex flex-col">
                <div className="h-48 bg-slate-100 flex items-center justify-center p-4">
                  {/* Placeholder image for product */}
                  <div className="w-24 h-24 bg-white rounded-full shadow-sm flex items-center justify-center text-primary font-bold text-2xl border-4 border-slate-50">
                    {product.name.charAt(0)}
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="text-xs font-semibold text-secondary mb-2">{product.category}</div>
                  <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{product.name}</h3>
                  <p className="text-sm text-slate-500 mb-4 line-clamp-2">{product.composition}</p>
                  <p className="text-xs text-slate-400 mb-4 flex-1">By {product.brandName}</p>
                  <Button asChild variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors">
                    <Link href={`/products/${product.id}`}>View Details</Link>
                  </Button>
                </div>
              </div>
            ))}
            
            {(!productsPage?.data || productsPage.data.length === 0) && (
              <div className="col-span-full text-center py-20 text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                <Filter className="h-12 w-12 mx-auto mb-4 text-slate-300" />
                <p className="text-lg">No products found matching your criteria.</p>
                <Button variant="link" onClick={() => { setSearch(""); setCategory("all"); }} className="mt-2">Clear Filters</Button>
              </div>
            )}
          </div>
        )}
      </div>
    </PublicLayout>
  );
}
