import { AdminLayout } from "@/components/layout/AdminLayout";
import {
  useGetBrands, useDeleteBrand, useCreateBrand, useUpdateBrand,
  getGetBrandsQueryKey,
} from "@workspace/api-client-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, Loader2, X, Package, ImageIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import type { Brand, BrandInput } from "@workspace/api-client-react";

const EMPTY: BrandInput = { name: "", logoUrl: "", description: "", displayOrder: 0 };

/** Small square avatar — shows logo if URL provided, else first letter */
function BrandAvatar({ name, logoUrl }: { name: string; logoUrl?: string | null }) {
  const [imgError, setImgError] = useState(false);
  if (logoUrl && !imgError) {
    return (
      <img
        src={logoUrl}
        alt={name}
        onError={() => setImgError(true)}
        className="h-9 w-9 rounded-lg object-contain border border-slate-200 bg-white p-0.5 flex-shrink-0"
      />
    );
  }
  return (
    <div className="h-9 w-9 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center flex-shrink-0">
      <span className="text-secondary font-bold text-sm">{name.charAt(0).toUpperCase()}</span>
    </div>
  );
}

interface BrandFormProps {
  initial: BrandInput;
  onSave: (data: BrandInput) => void;
  onCancel: () => void;
  saving: boolean;
  title: string;
}

function BrandForm({ initial, onSave, onCancel, saving, title }: BrandFormProps) {
  const [form, setForm] = useState<BrandInput>(initial);
  const [imgError, setImgError] = useState(false);
  const set = <K extends keyof BrandInput>(k: K, v: BrandInput[K]) => {
    setForm(f => ({ ...f, [k]: v }));
    if (k === "logoUrl") setImgError(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg">
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <h2 className="text-xl font-bold text-slate-900">{title}</h2>
          <button onClick={onCancel} className="text-slate-400 hover:text-slate-600"><X className="h-5 w-5" /></button>
        </div>
        <div className="p-6 space-y-4">
          {/* Logo preview + URL */}
          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0">
              {form.logoUrl && !imgError ? (
                <img
                  src={form.logoUrl}
                  alt={form.name}
                  onError={() => setImgError(true)}
                  className="h-20 w-20 rounded-xl object-contain border border-slate-200 bg-slate-50 p-1"
                />
              ) : (
                <div className="h-20 w-20 rounded-xl bg-secondary/10 border-2 border-dashed border-secondary/30 flex flex-col items-center justify-center gap-1">
                  {form.name ? (
                    <span className="text-3xl font-bold text-secondary">{form.name.charAt(0).toUpperCase()}</span>
                  ) : (
                    <ImageIcon className="h-7 w-7 text-slate-300" />
                  )}
                </div>
              )}
            </div>
            <div className="flex-1">
              <Label>Brand Logo URL</Label>
              <Input
                value={form.logoUrl ?? ""}
                onChange={e => set("logoUrl", e.target.value)}
                placeholder="https://example.com/logo.png"
                className="mt-1"
              />
              <p className="text-xs text-slate-400 mt-1">Paste a direct image URL. Leave blank to show brand initial.</p>
            </div>
          </div>

          <div>
            <Label>Brand Name *</Label>
            <Input value={form.name} onChange={e => set("name", e.target.value)} placeholder="e.g. Cipla" className="mt-1" />
          </div>
          <div>
            <Label>Description</Label>
            <Textarea
              value={form.description ?? ""}
              onChange={e => set("description", e.target.value)}
              placeholder="Brief description of the brand..."
              className="mt-1" rows={3}
            />
          </div>
          <div>
            <Label>Display Order <span className="text-slate-400 font-normal">(lower = shown first)</span></Label>
            <Input
              type="number"
              value={form.displayOrder ?? 0}
              onChange={e => set("displayOrder", parseInt(e.target.value) || 0)}
              className="mt-1 w-32"
            />
          </div>
        </div>
        <div className="flex justify-end gap-3 p-6 border-t border-slate-200">
          <Button variant="outline" onClick={onCancel} disabled={saving}>Cancel</Button>
          <Button onClick={() => onSave(form)} disabled={saving || !form.name.trim()}>
            {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            {title}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function AdminBrands() {
  const [modal, setModal] = useState<null | { mode: "add" } | { mode: "edit"; brand: Brand }>(null);
  const { toast } = useToast();
  const qc = useQueryClient();

  const { data: brands, isLoading, refetch } = useGetBrands({
    query: { queryKey: getGetBrandsQueryKey() }
  });

  const deleteMutation = useDeleteBrand();
  const createMutation = useCreateBrand();
  const updateMutation = useUpdateBrand();

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ["getBrands"] });
    refetch();
  };

  const handleDelete = (id: number, name: string) => {
    if (!confirm(`Delete brand "${name}"? This will not delete associated products.`)) return;
    deleteMutation.mutate({ id }, {
      onSuccess: () => { toast({ title: "Deleted", description: `${name} removed.` }); invalidate(); },
      onError: () => toast({ variant: "destructive", title: "Error", description: "Failed to delete brand." }),
    });
  };

  const handleSave = (data: BrandInput) => {
    if (!modal) return;
    if (modal.mode === "add") {
      createMutation.mutate({ data }, {
        onSuccess: () => { toast({ title: "Added", description: `${data.name} created.` }); setModal(null); invalidate(); },
        onError: () => toast({ variant: "destructive", title: "Error", description: "Failed to create brand." }),
      });
    } else {
      updateMutation.mutate({ id: modal.brand.id, data }, {
        onSuccess: () => { toast({ title: "Updated", description: `${data.name} saved.` }); setModal(null); invalidate(); },
        onError: () => toast({ variant: "destructive", title: "Error", description: "Failed to update brand." }),
      });
    }
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;

  return (
    <AdminLayout>
      {modal && (
        <BrandForm
          title={modal.mode === "add" ? "Add Brand" : "Edit Brand"}
          initial={modal.mode === "add" ? EMPTY : {
            name: modal.brand.name,
            logoUrl: modal.brand.logoUrl ?? "",
            description: modal.brand.description ?? "",
            displayOrder: modal.brand.displayOrder ?? 0,
          }}
          onSave={handleSave}
          onCancel={() => setModal(null)}
          saving={isSaving}
        />
      )}

      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Brands</h1>
          <p className="text-slate-500 text-sm mt-1">{brands?.length ?? 0} pharmaceutical brands</p>
        </div>
        <Button onClick={() => setModal({ mode: "add" })}>
          <Plus className="mr-2 h-4 w-4" /> Add Brand
        </Button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {isLoading ? (
          <div className="flex justify-center p-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16 pl-4">Logo</TableHead>
                <TableHead>Brand Name</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="w-24 text-center">Products</TableHead>
                <TableHead className="w-24 text-center">Order</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {brands?.map((brand) => (
                <TableRow key={brand.id} className="hover:bg-slate-50">
                  <TableCell className="pl-4">
                    <BrandAvatar name={brand.name} logoUrl={brand.logoUrl} />
                  </TableCell>
                  <TableCell className="font-semibold text-slate-800">{brand.name}</TableCell>
                  <TableCell className="text-sm text-slate-500 max-w-64 truncate">
                    {brand.description || <span className="italic text-slate-300">No description</span>}
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                      <Package className="h-3.5 w-3.5" /> {brand.productCount ?? 0}
                    </span>
                  </TableCell>
                  <TableCell className="text-center text-sm text-slate-600">{brand.displayOrder ?? 0}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost" size="icon" className="mr-1 hover:bg-blue-50"
                      onClick={() => setModal({ mode: "edit", brand })}
                    >
                      <Edit className="h-4 w-4 text-blue-500" />
                    </Button>
                    <Button
                      variant="ghost" size="icon" className="hover:bg-red-50"
                      onClick={() => handleDelete(brand.id, brand.name)}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {(!brands || brands.length === 0) && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-slate-400">No brands found</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>
    </AdminLayout>
  );
}
