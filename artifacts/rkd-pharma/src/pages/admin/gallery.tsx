import { AdminLayout } from "@/components/layout/AdminLayout";
import {
  useGetGallery,
  getGetGalleryQueryKey,
  useDeleteGalleryItem,
  useCreateGalleryItem,
  useUpdateGalleryItem,
  useGetAlbums,
} from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Trash2, Edit, Loader2, Image as ImageIcon, X, Filter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import type { GalleryItem, GalleryItemInput } from "@workspace/api-client-react";

const EMPTY_FORM: GalleryItemInput = {
  url: "",
  type: "image",
  album: "General",
  caption: "",
  thumbnailUrl: "",
  displayOrder: 0,
};

interface GalleryFormProps {
  initial: GalleryItemInput;
  title: string;
  onSave: (data: GalleryItemInput) => void;
  onCancel: () => void;
  saving: boolean;
  albums: string[];
}

function GalleryForm({ initial, title, onSave, onCancel, saving, albums }: GalleryFormProps) {
  const [form, setForm] = useState<GalleryItemInput>(initial);
  const [imgError, setImgError] = useState(false);
  const [newAlbum, setNewAlbum] = useState("");
  const [showNewAlbum, setShowNewAlbum] = useState(false);

  const set = <K extends keyof GalleryItemInput>(k: K, v: GalleryItemInput[K]) => {
    setForm(f => ({ ...f, [k]: v }));
    if (k === "url") setImgError(false);
  };

  const handleAlbumChange = (val: string) => {
    if (val === "__new__") {
      setShowNewAlbum(true);
    } else {
      set("album", val);
      setShowNewAlbum(false);
    }
  };

  const handleNewAlbum = () => {
    if (newAlbum.trim()) {
      set("album", newAlbum.trim());
      setShowNewAlbum(false);
    }
  };

  const allAlbums = Array.from(new Set([...albums, form.album])).filter(Boolean);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <h2 className="text-xl font-bold text-slate-900">{title}</h2>
          <button onClick={onCancel} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Image preview */}
          <div className="flex flex-col items-center">
            <div className="w-full h-48 rounded-xl border-2 border-dashed border-slate-200 overflow-hidden flex items-center justify-center bg-slate-50 mb-3">
              {form.url && !imgError ? (
                <img
                  src={form.url}
                  alt="Preview"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover rounded-xl"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-slate-400">
                  <ImageIcon className="h-12 w-12" />
                  <span className="text-sm">Image preview will appear here</span>
                </div>
              )}
            </div>
          </div>

          <div>
            <Label>Image URL *</Label>
            <Input
              value={form.url}
              onChange={e => set("url", e.target.value)}
              placeholder="https://example.com/image.jpg or Google Image URL"
              className="mt-1"
            />
            <p className="text-xs text-slate-400 mt-1">Paste any direct image URL — Google Images, Unsplash, or your server.</p>
          </div>

          <div>
            <Label>Thumbnail URL <span className="text-slate-400 font-normal">(optional)</span></Label>
            <Input
              value={form.thumbnailUrl ?? ""}
              onChange={e => set("thumbnailUrl", e.target.value)}
              placeholder="Leave blank to use the main image URL"
              className="mt-1"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Type *</Label>
              <select
                value={form.type}
                onChange={e => set("type", e.target.value as "image" | "video")}
                className="mt-1 w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="image">Image</option>
                <option value="video">Video</option>
              </select>
            </div>
            <div>
              <Label>Album *</Label>
              {showNewAlbum ? (
                <div className="flex gap-2 mt-1">
                  <Input
                    value={newAlbum}
                    onChange={e => setNewAlbum(e.target.value)}
                    placeholder="Album name..."
                    onKeyDown={e => e.key === "Enter" && handleNewAlbum()}
                    autoFocus
                  />
                  <Button size="sm" onClick={handleNewAlbum} type="button">Add</Button>
                </div>
              ) : (
                <select
                  value={form.album}
                  onChange={e => handleAlbumChange(e.target.value)}
                  className="mt-1 w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {allAlbums.map(a => <option key={a} value={a}>{a}</option>)}
                  <option value="__new__">+ Create new album...</option>
                </select>
              )}
            </div>
          </div>

          <div>
            <Label>Caption <span className="text-slate-400 font-normal">(optional)</span></Label>
            <Input
              value={form.caption ?? ""}
              onChange={e => set("caption", e.target.value)}
              placeholder="Brief description of the image..."
              className="mt-1"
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
          <Button
            onClick={() => onSave(form)}
            disabled={saving || !form.url.trim() || !form.album.trim()}
          >
            {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            {title}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function AdminGallery() {
  const [modal, setModal] = useState<null | { mode: "add" } | { mode: "edit"; item: GalleryItem }>(null);
  const [albumFilter, setAlbumFilter] = useState<string>("all");
  const { toast } = useToast();
  const qc = useQueryClient();

  const { data: albums } = useGetAlbums();
  const { data: items, isLoading, refetch } = useGetGallery(
    albumFilter !== "all" ? { album: albumFilter } : {},
  );

  const deleteMutation = useDeleteGalleryItem();
  const createMutation = useCreateGalleryItem();
  const updateMutation = useUpdateGalleryItem();

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ["getGallery"] });
    qc.invalidateQueries({ queryKey: ["getAlbums"] });
    refetch();
  };

  const handleDelete = (id: number) => {
    if (!confirm("Delete this gallery image? This cannot be undone.")) return;
    deleteMutation.mutate({ id }, {
      onSuccess: () => { toast({ title: "Deleted", description: "Image removed from gallery." }); invalidate(); },
      onError: () => toast({ variant: "destructive", title: "Error", description: "Failed to delete image." }),
    });
  };

  const handleSave = (data: GalleryItemInput) => {
    if (!modal) return;
    if (modal.mode === "add") {
      createMutation.mutate({ data }, {
        onSuccess: () => { toast({ title: "Added", description: "Image added to gallery." }); setModal(null); invalidate(); },
        onError: () => toast({ variant: "destructive", title: "Error", description: "Failed to add image." }),
      });
    } else {
      updateMutation.mutate({ id: modal.item.id, data }, {
        onSuccess: () => { toast({ title: "Updated", description: "Gallery image updated." }); setModal(null); invalidate(); },
        onError: () => toast({ variant: "destructive", title: "Error", description: "Failed to update image." }),
      });
    }
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;
  const allAlbums = albums ?? [];

  return (
    <AdminLayout>
      {modal && (
        <GalleryForm
          title={modal.mode === "add" ? "Add Gallery Image" : "Edit Gallery Image"}
          initial={
            modal.mode === "add"
              ? EMPTY_FORM
              : {
                  url: modal.item.url,
                  thumbnailUrl: modal.item.thumbnailUrl ?? "",
                  type: modal.item.type as "image" | "video",
                  album: modal.item.album,
                  caption: modal.item.caption ?? "",
                  displayOrder: modal.item.displayOrder ?? 0,
                }
          }
          albums={allAlbums}
          onSave={handleSave}
          onCancel={() => setModal(null)}
          saving={isSaving}
        />
      )}

      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Gallery</h1>
          <p className="text-slate-500 text-sm mt-1">{items?.length ?? 0} images across {allAlbums.length} albums</p>
        </div>
        <Button onClick={() => setModal({ mode: "add" })}>
          <Plus className="mr-2 h-4 w-4" /> Add Image
        </Button>
      </div>

      {/* Album filter */}
      {allAlbums.length > 0 && (
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          <Filter className="h-4 w-4 text-slate-400" />
          <button
            onClick={() => setAlbumFilter("all")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              albumFilter === "all"
                ? "bg-primary text-white shadow-sm"
                : "bg-white border border-slate-200 text-slate-600 hover:border-primary hover:text-primary"
            }`}
          >
            All
          </button>
          {allAlbums.map(album => (
            <button
              key={album}
              onClick={() => setAlbumFilter(album)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                albumFilter === album
                  ? "bg-primary text-white shadow-sm"
                  : "bg-white border border-slate-200 text-slate-600 hover:border-primary hover:text-primary"
              }`}
            >
              {album}
            </button>
          ))}
        </div>
      )}

      {isLoading ? (
        <div className="flex justify-center p-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {items?.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden group relative"
            >
              <div className="aspect-[4/3] bg-slate-100 flex items-center justify-center relative overflow-hidden">
                {item.url ? (
                  <img
                    src={item.url}
                    alt={item.caption || "Gallery"}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <ImageIcon className="text-slate-400 w-12 h-12" />
                )}
                {/* Hover overlay with actions */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <Button
                    size="icon"
                    variant="secondary"
                    className="h-9 w-9 bg-white/90 hover:bg-white text-slate-700"
                    onClick={() => setModal({ mode: "edit", item })}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="destructive"
                    className="h-9 w-9"
                    onClick={() => handleDelete(item.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full truncate">
                    {item.album}
                  </span>
                  <span className="text-xs text-slate-400 capitalize">{item.type}</span>
                </div>
                {item.caption && (
                  <p className="text-xs text-slate-500 mt-1.5 truncate">{item.caption}</p>
                )}
              </div>
            </div>
          ))}
          {(!items || items.length === 0) && (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-slate-400 bg-white rounded-xl border-2 border-dashed border-slate-200">
              <ImageIcon className="h-16 w-16 mb-4 opacity-30" />
              <p className="text-lg font-medium">No images in this album</p>
              <p className="text-sm mt-1">Click "Add Image" to upload your first photo.</p>
            </div>
          )}
        </div>
      )}
    </AdminLayout>
  );
}
