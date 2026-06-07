import { AdminLayout } from "@/components/layout/AdminLayout";
import { useGetGallery, getGetGalleryQueryKey, useDeleteGalleryItem } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Loader2, Image as ImageIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminGallery() {
  const { data: items, isLoading, refetch } = useGetGallery({}, {
    query: { queryKey: getGetGalleryQueryKey({}) }
  });
  
  const deleteMutation = useDeleteGalleryItem();
  const { toast } = useToast();

  const handleDelete = (id: number) => {
    if(confirm("Are you sure you want to delete this gallery item?")) {
      deleteMutation.mutate({ id }, {
        onSuccess: () => {
          toast({ title: "Success", description: "Image deleted successfully" });
          refetch();
        },
        onError: () => {
          toast({ variant: "destructive", title: "Error", description: "Failed to delete image" });
        }
      });
    }
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Gallery</h1>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Upload Image
        </Button>
      </div>

      {isLoading ? (
        <div className="flex justify-center p-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items?.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden group">
              <div className="aspect-[4/3] bg-slate-100 flex items-center justify-center relative">
                {item.url ? (
                  <img src={item.url} alt={item.caption || "Gallery"} className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon className="text-slate-400 w-12 h-12" />
                )}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button variant="destructive" size="icon" onClick={() => handleDelete(item.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold truncate">{item.album}</p>
                {item.caption && <p className="text-xs text-slate-500 truncate mt-1">{item.caption}</p>}
              </div>
            </div>
          ))}
          {(!items || items.length === 0) && (
            <div className="col-span-full text-center py-20 text-slate-500 bg-white rounded-xl border border-dashed border-slate-200">
              No gallery items found
            </div>
          )}
        </div>
      )}
    </AdminLayout>
  );
}
