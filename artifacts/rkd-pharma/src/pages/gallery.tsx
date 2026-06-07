import { PublicLayout } from "@/components/layout/PublicLayout";
import { useGetGallery, getGetGalleryQueryKey, useGetAlbums, getGetAlbumsQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useState } from "react";
import { ZoomIn } from "lucide-react";

export default function Gallery() {
  const [selectedAlbum, setSelectedAlbum] = useState<string>("all");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const { data: albums } = useGetAlbums({
    query: { queryKey: getGetAlbumsQueryKey() }
  });

  const { data: items, isLoading } = useGetGallery({
    album: selectedAlbum !== "all" ? selectedAlbum : undefined
  }, {
    query: { queryKey: getGetGalleryQueryKey({ album: selectedAlbum !== "all" ? selectedAlbum : undefined }) }
  });

  return (
    <PublicLayout>
      <div className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Infrastructure & Gallery</h1>
          <p className="text-slate-300 max-w-2xl mx-auto">Take a glimpse into our state-of-the-art cold chain storage and distribution facilities.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {albums && albums.length > 0 && (
          <Tabs defaultValue="all" value={selectedAlbum} onValueChange={setSelectedAlbum} className="w-full mb-12">
            <div className="flex justify-center">
              <TabsList className="bg-slate-100 p-1 flex-wrap h-auto">
                <TabsTrigger value="all" className="px-6 py-2">All Photos</TabsTrigger>
                {albums.map(album => (
                  <TabsTrigger key={album} value={album} className="px-6 py-2">{album}</TabsTrigger>
                ))}
              </TabsList>
            </div>
          </Tabs>
        )}

        {isLoading ? (
          <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-64 w-full rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
            {items?.map(item => (
              <div 
                key={item.id} 
                className="break-inside-avoid relative group rounded-xl overflow-hidden cursor-pointer shadow-sm border border-slate-200"
                onClick={() => setSelectedImage(item.url)}
              >
                {/* Fallback to gray box if no valid URL, typically you'd use <img src={item.url} /> */}
                <div className="w-full min-h-[200px] bg-slate-200 aspect-[4/3] flex items-center justify-center">
                   {item.url ? <img src={item.url} alt={item.caption || "Gallery image"} className="w-full h-full object-cover" /> : <span className="text-slate-400">Image</span>}
                </div>
                
                <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                  <ZoomIn className="text-white w-10 h-10" />
                </div>
                {item.caption && (
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform">
                    <p className="text-sm font-medium">{item.caption}</p>
                  </div>
                )}
              </div>
            ))}

            {(!items || items.length === 0) && (
              <div className="col-span-full text-center py-20 text-slate-500">
                <p className="text-lg">No images found in this album.</p>
              </div>
            )}
          </div>
        )}
      </div>

      <Dialog open={!!selectedImage} onOpenChange={(open) => !open && setSelectedImage(null)}>
        <DialogContent className="max-w-5xl bg-transparent border-none shadow-none p-0 overflow-hidden flex items-center justify-center">
          {selectedImage && (
             <img src={selectedImage} alt="Fullscreen preview" className="max-w-full max-h-[90vh] object-contain rounded-md" />
          )}
        </DialogContent>
      </Dialog>
    </PublicLayout>
  );
}
