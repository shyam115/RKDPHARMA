import { PublicLayout } from "@/components/layout/PublicLayout";
import { useGetGallery, getGetGalleryQueryKey, useGetAlbums, getGetAlbumsQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useState } from "react";
import { ZoomIn, Image as ImageIcon } from "lucide-react";

export default function Gallery() {
  const [selectedAlbum, setSelectedAlbum] = useState<string>("all");
  const [selectedImage, setSelectedImage] = useState<{url: string, caption?: string | null} | null>(null);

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
      <div className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-block px-3 py-1 rounded-full glass-dark text-secondary text-sm font-bold uppercase tracking-wider mb-6">
            Infrastructure
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Our Facilities</h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">Take a glimpse into our state-of-the-art cold chain storage, distribution facilities, and office infrastructure.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {albums && albums.length > 0 && (
          <div className="flex justify-center mb-12">
            <Tabs defaultValue="all" value={selectedAlbum} onValueChange={setSelectedAlbum} className="w-full max-w-3xl">
              <TabsList className="bg-slate-100 p-1 flex flex-wrap h-auto w-full justify-center">
                <TabsTrigger value="all" className="px-6 py-2.5 text-sm font-semibold uppercase tracking-wider data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm">All Photos</TabsTrigger>
                {albums.map(album => (
                  <TabsTrigger key={album} value={album} className="px-6 py-2.5 text-sm font-semibold uppercase tracking-wider data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm">{album}</TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        )}

        {isLoading ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {Array.from({ length: 9 }).map((_, i) => (
              <Skeleton key={i} className={`w-full bg-slate-100 ${i % 3 === 0 ? 'h-96' : i % 2 === 0 ? 'h-64' : 'h-80'}`} />
            ))}
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {items?.map(item => (
              <div 
                key={item.id} 
                className="break-inside-avoid relative group overflow-hidden cursor-pointer bg-slate-100 border border-slate-200"
                onClick={() => item.url && setSelectedImage({url: item.url, caption: item.caption})}
              >
                {item.url ? (
                  <img src={item.url} alt={item.caption || "Facility image"} className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                ) : (
                  <div className="w-full aspect-[4/3] flex flex-col items-center justify-center text-slate-300">
                    <ImageIcon className="w-12 h-12 mb-2" />
                    <span className="text-sm font-medium">Image unavailable</span>
                  </div>
                )}
                
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                  <ZoomIn className="text-white w-12 h-12 transform scale-50 group-hover:scale-100 transition-transform duration-300" />
                </div>
                
                {item.caption && (
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 text-white transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-sm font-semibold tracking-wide">{item.caption}</p>
                    <p className="text-xs text-slate-300 uppercase tracking-wider mt-1">{item.album}</p>
                  </div>
                )}
              </div>
            ))}

            {(!items || items.length === 0) && (
              <div className="col-span-full flex flex-col items-center justify-center py-20 text-center bg-slate-50 border border-dashed border-slate-300 w-full break-inside-avoid">
                <ImageIcon className="h-12 w-12 text-slate-300 mb-4" />
                <p className="text-xl text-slate-500 font-medium">No images found in this category.</p>
              </div>
            )}
          </div>
        )}
      </div>

      <Dialog open={!!selectedImage} onOpenChange={(open) => !open && setSelectedImage(null)}>
        <DialogContent className="max-w-[90vw] w-fit max-h-[95vh] bg-black/95 border-none shadow-2xl p-0 overflow-hidden flex flex-col items-center justify-center" aria-describedby="fullscreen-image-caption">
          <DialogTitle className="sr-only">Image Preview</DialogTitle>
          {selectedImage && (
            <div className="relative w-full h-full flex flex-col items-center">
              <img src={selectedImage.url} alt={selectedImage.caption || "Fullscreen preview"} className="max-w-full max-h-[85vh] object-contain" />
              {selectedImage.caption && (
                <div id="fullscreen-image-caption" className="absolute bottom-0 w-full bg-black/80 p-4 text-center">
                  <p className="text-white text-lg font-medium">{selectedImage.caption}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </PublicLayout>
  );
}
