import { useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';

export interface GalleryImage {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
}

interface ImageGalleryProps {
  images: GalleryImage[];
  title?: string;
}

export default function ImageGallery({ images, title }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleImageClick = (index: number) => {
    setSelectedIndex(index);
  };

  const handlePreviousModal = () => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? images.length - 1 : prev - 1;
    });
  };

  const handleNextModal = () => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return prev === images.length - 1 ? 0 : prev + 1;
    });
  };

  return (
    <>
      <div className="space-y-6">
        {title && (
          <h2 className="text-3xl font-bold text-slate-900">{title}</h2>
        )}

        {/* Main Featured Image */}
        <div className="relative h-96 bg-slate-200 rounded-lg overflow-hidden group cursor-pointer">
          <img
            src={images[currentIndex].image}
            alt={images[currentIndex].title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            onClick={() => handleImageClick(currentIndex)}
          />

          {/* Image Info Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <h3 className="text-2xl font-bold text-white mb-2">
              {images[currentIndex].title}
            </h3>
            <p className="text-white/90 mb-3">{images[currentIndex].description}</p>
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <ZoomIn className="w-4 h-4" />
              <span>Click to view full size</span>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={handlePrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full transition-colors z-10"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6 text-slate-900" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full transition-colors z-10"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6 text-slate-900" />
          </button>

          {/* Image Counter */}
          <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
            {currentIndex + 1} / {images.length}
          </div>
        </div>

        {/* Image Category Badge */}
        <div className="flex items-center gap-2">
          <span className="inline-block bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium">
            {images[currentIndex].category}
          </span>
        </div>

        {/* Thumbnail Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {images.map((image, index) => (
            <button
              key={image.id}
              onClick={() => setCurrentIndex(index)}
              className={`relative h-24 rounded-lg overflow-hidden transition-all duration-200 ${
                currentIndex === index
                  ? 'ring-4 ring-emerald-500 scale-105'
                  : 'hover:scale-105 opacity-75 hover:opacity-100'
              }`}
            >
              <img
                src={image.image}
                alt={image.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
            </button>
          ))}
        </div>

        {/* Image Details */}
        <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
          <h4 className="text-lg font-semibold text-slate-900 mb-2">
            {images[currentIndex].title}
          </h4>
          <p className="text-slate-700">{images[currentIndex].description}</p>
        </div>
      </div>

      {/* Fullscreen Modal */}
      {selectedIndex !== null && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
          {/* Close Button */}
          <button
            onClick={() => setSelectedIndex(null)}
            className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors"
            aria-label="Close"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Main Image */}
          <div className="relative w-full h-full flex items-center justify-center">
            <img
              src={images[selectedIndex].image}
              alt={images[selectedIndex].title}
              className="max-w-full max-h-full object-contain"
            />

            {/* Navigation Buttons */}
            <button
              onClick={handlePreviousModal}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 p-3 rounded-full transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-8 h-8 text-white" />
            </button>
            <button
              onClick={handleNextModal}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 p-3 rounded-full transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-8 h-8 text-white" />
            </button>

            {/* Image Info */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <h3 className="text-2xl font-bold text-white mb-2">
                {images[selectedIndex].title}
              </h3>
              <p className="text-white/90 mb-3">{images[selectedIndex].description}</p>
              <div className="text-white/80 text-sm">
                {selectedIndex + 1} / {images.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
