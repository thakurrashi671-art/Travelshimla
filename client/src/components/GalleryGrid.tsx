import { useState, useEffect } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart } from 'lucide-react';
import { toast } from 'sonner';

export function GalleryGrid() {
  const [images, setImages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [offset, setOffset] = useState(0);
  const [likedImages, setLikedImages] = useState<Set<number>>(new Set());

  const galleryQuery = trpc.gallery.getApproved.useQuery({
    limit: 12,
    offset,
  });

  const likeMutation = trpc.gallery.like.useMutation({
    onSuccess: () => {
      toast.success('Liked!');
    },
    onError: () => {
      toast.error('Failed to like image');
    },
  });

  useEffect(() => {
    if (galleryQuery.data) {
      setImages((prev) => (offset === 0 ? galleryQuery.data || [] : [...prev, ...(galleryQuery.data || [])]));
      setIsLoading(false);
    }
  }, [galleryQuery.data, offset]);

  const handleLike = (imageId: number) => {
    if (likedImages.has(imageId)) {
      toast.info('You already liked this image');
      return;
    }

    likeMutation.mutate({ imageId });
    setLikedImages((prev) => new Set(prev).add(imageId));
  };

  const handleLoadMore = () => {
    setOffset((prev) => prev + 12);
  };

  if (isLoading && images.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500">Loading gallery...</p>
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500">No images yet. Be the first to share!</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((image) => (
          <Card key={image.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <CardContent className="p-0">
              <div className="relative group">
                <img
                  src={image.imageUrl}
                  alt={image.title}
                  className="w-full h-64 object-cover group-hover:opacity-75 transition-opacity"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-end justify-between p-4 opacity-0 group-hover:opacity-100">
                  <div className="text-white">
                    <h3 className="font-semibold">{image.title}</h3>
                    {image.location && <p className="text-sm text-gray-200">{image.location}</p>}
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleLike(image.id)}
                    disabled={likeMutation.isPending}
                    className="text-white hover:bg-white hover:text-red-500"
                  >
                    <Heart className="w-5 h-5" fill={likedImages.has(image.id) ? 'currentColor' : 'none'} />
                  </Button>
                </div>
              </div>
              <div className="p-4">
                <p className="text-sm text-gray-600">{image.description}</p>
                <div className="flex justify-between items-center mt-3 text-sm">
                  <span className="text-gray-500">❤️ {image.likes} likes</span>
                  {image.season && <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">{image.season}</span>}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {images.length % 12 === 0 && images.length > 0 && (
        <div className="flex justify-center">
          <Button onClick={handleLoadMore} disabled={galleryQuery.isLoading}>
            {galleryQuery.isLoading ? 'Loading...' : 'Load More'}
          </Button>
        </div>
      )}
    </div>
  );
}
