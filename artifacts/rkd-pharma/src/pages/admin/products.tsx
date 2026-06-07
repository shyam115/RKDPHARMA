import { AdminLayout } from "@/components/layout/AdminLayout";
import {
  useGetProducts, useDeleteProduct, useCreateProduct, useUpdateProduct,
  useGetBrands, getGetProductsQueryKey,
} from "@workspace/api-client-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, Search, Loader2, Star, X, ImageIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import type { Product, ProductInput } from "@workspace/api-client-react";

const CATEGORIES = [
  "Life Saving Drugs",
  "Emergency Medicines",
  "Antibiotics",
  "Anti Infectives",
  "ICU Medicines",
  "Critical Care Medicines",
  "Anaesthesia Products",
];

const EMPTY: ProductInput = {
  name: "", brandName: "", category: CATEGORIES[0], composition: "",
  description: "", imageUrl: "", featured: false,
};

/** Small square avatar — shows image if URL provided, else first letter */
function ProductAvatar({ name, imageUrl }: { name: string; imageUrl?: string | null }) {
  const [imgError, setImgError] = useState(false);
  if (imageUrl && !imgError) {
    return (
      <img
        src={imageUrl}
        alt={name}
        onError={() => setImgError(true)}
        className="h-9 w-9 rounded-lg object-cover border border-slate-200 flex-shrink-0"
      />
    );
  }
  return (
    <div className="h-9 w-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
      <span className="text-primary font-bold text-sm">{name.charAt(0).toUpperCase()}</span>
    </div>
  );
}

interface ProductFormProps {
  initial: ProductInput;
  brands: string[];
  onSave: (data: ProductInput) => void;
  onCancel: () => void;
  saving: boolean;
  title: string;
}

function ProductForm({ initial, brands, onSave, onCancel, saving, title }: ProductFormProps) {
  const [form, setForm] = useState<ProductInput>(initial);
  const [imgError, setImgError] = useState(false);
  const set = (k: keyof ProductInput, v: string | boolean) => {
    setForm(f => ({ ...f, [k]: v }));
    if (k === "imageUrl") setImgError(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <h2 className="text-xl font-bold text-slate-900">{title}</h2>
          <button onClick={onCancel} className="text-slate-400 hover:text-slate-600"><X className="h-5 w-5" /></button>
        </div>
        <div className="p-6 space-y-4">
          {/* Image preview + URL */}
          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0">
              {form.imageUrl && !imgError ? (
                <img
                  src={form.imageUrl}
                  alt={form.name}
                  onError={() => setImgError(true)}
                  className="h-20 w-20 rounded-xl object-cover border border-slate-200"
                />
              ) : (
                <div className="h-20 w-20 rounded-xl bg-primary/10 border-2 border-dashed border-primary/30 flex flex-col items-center justify-center gap-1">
                  {form.name ? (
                    <span className="text-2xl font-bold text-primary">{form.name.charAt(0).toUpperCase()}</span>
                  ) : (
                    <ImageIcon className="h-7 w-7 text-slate-300" />
                  )}
                </div>
              )}
            </div>
            <div className="flex-1">
              <Label>Product Image URL</Label>
              <Input
                value={form.imageUrl ?? ""}
                onChange={e => set("imageUrl", e.target.value)}
                placeholder="https://example.com/image.jpg"
                className="mt-1"
              />
              <p className="text-xs text-slate-400 mt-1">Paste a direct image URL. Leave blank to show the product initial.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Product Name *</Label>
              <Input value={form.name} onChange={e => set("name", e.target.value)} placeholder="e.g. Monocef 1gm Inj." className="mt-1" />
            </div>
            <div>
              <Label>Brand *</Label>
              <select
                value={form.brandName}
                onChange={e => set("brandName", e.target.value)}
                className="mt-1 w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Select brand...</option>
                {brands.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <Label>Category *</Label>
              <select
                value={form.category}
                onChange={e => set("category", e.target.value)}
                className="mt-1 w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <Label>Composition *</Label>
              <Input value={form.composition} onChange={e => set("composition", e.target.value)} placeholder="e.g. Meropenem 1g" className="mt-1" />
            </div>
          </div>
          <div>
            <Label>Description</Label>
            <Textarea value={form.description ?? ""} onChange={e => set("description", e.target.value)} placeholder="Optional product description..." className="mt-1" rows={3} />
          </div>
          <div>
            <Label>Packaging</Label>
            <Input value={form.packaging ?? ""} onChange={e => set("packaging", e.target.value)} placeholder="e.g. Box of 10 vials" className="mt-1" />
          </div>
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="featured"
              checked={!!form.featured}
              onChange={e => set("featured", e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-primary"
            />
            <Label htmlFor="featured" className="cursor-pointer">Mark as Featured <span className="text-slate-400 font-normal">(shown on homepage)</span></Label>
          </div>
        </div>
        <div className="flex justify-end gap-3 p-6 border-t border-slate-200">
          <Button variant="outline" onClick={onCancel} disabled={saving}>Cancel</Button>
          <Button onClick={() => onSave(form)} disabled={saving || !form.name || !form.brandName || !form.composition}>
            {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            {title}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function AdminProducts() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState<null | { mode: "add" } | { mode: "edit"; product: Product }>(null);
  const { toast } = useToast();
  const qc = useQueryClient();

  const params = { search: search || undefined, category: categoryFilter || undefined, page, limit: 20 };
  const { data: productsPage, isLoading, refetch } = useGetProducts(params, {
    query: { queryKey: getGetProductsQueryKey(params) }
  });
  const { data: brands } = useGetBrands();
  const brandNames = brands?.map(b => b.name) ?? [];

  const deleteMutation = useDeleteProduct();
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct();

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ["getProducts"] });
    refetch();
  };

  const handleDelete = (id: number, name: string) => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    deleteMutation.mutate({ id }, {
      onSuccess: () => { toast({ title: "Deleted", description: `${name} removed.` }); invalidate(); },
      onError: () => toast({ variant: "destructive", title: "Error", description: "Failed to delete product." }),
    });
  };

  const handleSave = (data: ProductInput) => {
    if (!modal) return;
    if (modal.mode === "add") {
      createMutation.mutate({ data }, {
        onSuccess: () => { toast({ title: "Added", description: `${data.name} created.` }); setModal(null); invalidate(); },
        onError: () => toast({ variant: "destructive", title: "Error", description: "Failed to create product." }),
      });
    } else {
      updateMutation.mutate({ id: modal.product.id, data }, {
        onSuccess: () => { toast({ title: "Updated", description: `${data.name} saved.` }); setModal(null); invalidate(); },
        onError: () => toast({ variant: "destructive", title: "Error", description: "Failed to update product." }),
      });
    }
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;
  const total = productsPage?.total ?? 0;
  const totalPages = Math.ceil(total / 20);

  return (
    <AdminLayout>
      {modal && (
        <ProductForm
          title={modal.mode === "add" ? "Add Product" : "Edit Product"}
          initial={modal.mode === "add" ? EMPTY : {
            name: modal.product.name,
            brandName: modal.product.brandName,
            category: modal.product.category,
            composition: modal.product.composition,
            description: modal.product.description ?? "",
            packaging: modal.product.packaging ?? "",
            imageUrl: modal.product.imageUrl ?? "",
            featured: modal.product.featured ?? false,
          }}
          brands={brandNames}
          onSave={handleSave}
          onCancel={() => setModal(null)}
          saving={isSaving}
        />
      )}

      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Products</h1>
          <p className="text-slate-500 text-sm mt-1">{total} products in catalog</p>
        </div>
        <Button onClick={() => setModal({ mode: "add" })}>
          <Plus className="mr-2 h-4 w-4" /> Add Product
        </Button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-48">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search products or compositions..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              className="pl-9"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={e => { setCategoryFilter(e.target.value); setPage(1); }}
            className="border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">All Categories</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {isLoading ? (
          <div className="flex justify-center p-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12 pl-4">Image</TableHead>
                  <TableHead>Product Name</TableHead>
                  <TableHead>Brand</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Composition</TableHead>
                  <TableHead className="w-20 text-center">Featured</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {productsPage?.data?.map((product) => (
                  <TableRow key={product.id} className="hover:bg-slate-50">
                    <TableCell className="pl-4">
                      <ProductAvatar name={product.name} imageUrl={product.imageUrl} />
                    </TableCell>
                    <TableCell className="font-medium text-slate-800">{product.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-xs">{product.brandName}</Badge>
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">{product.category}</TableCell>
                    <TableCell className="text-sm text-slate-500 max-w-48 truncate">{product.composition}</TableCell>
                    <TableCell className="text-center">
                      {product.featured && <Star className="h-4 w-4 text-amber-500 fill-amber-500 mx-auto" />}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost" size="icon" className="mr-1 hover:bg-blue-50"
                        onClick={() => setModal({ mode: "edit", product })}
                      >
                        <Edit className="h-4 w-4 text-blue-500" />
                      </Button>
                      <Button
                        variant="ghost" size="icon" className="hover:bg-red-50"
                        onClick={() => handleDelete(product.id, product.name)}
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {(!productsPage?.data || productsPage.data.length === 0) && (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-12 text-slate-400">
                      No products found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>

            {totalPages > 1 && (
              <div className="flex items-center justify-between px-4 py-3 border-t border-slate-200">
                <p className="text-sm text-slate-500">Page {page} of {totalPages} ({total} total)</p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => setPage(p => p - 1)} disabled={page <= 1}>Previous</Button>
                  <Button variant="outline" size="sm" onClick={() => setPage(p => p + 1)} disabled={page >= totalPages}>Next</Button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </AdminLayout>
  );
}
