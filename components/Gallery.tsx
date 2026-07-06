"use client";

import { useEffect, useState } from "react";
import { ImageIcon, X } from "lucide-react";

interface GalleryItem {
  id: number;
  image_url: string;
  caption: string | null;
}

export default function Gallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/gallery")
      .then((r) => r.json())
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section id="gallery" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-orange border-t-transparent rounded-full animate-spin" />
        </div>
      </section>
    );
  }

  if (items.length === 0) return null;

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange/10 text-orange text-sm font-medium mb-4">
            Gallery
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-grey-dark">
            Our Work
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-orange to-orange-light rounded-full mx-auto mt-4" />
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightbox(item.id)}
              className="break-inside-avoid group relative overflow-hidden rounded-xl cursor-pointer"
            >
              <img
                src={item.image_url}
                alt={item.caption || "Gallery image"}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-end">
                {item.caption && (
                  <p className="text-white text-sm p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    {item.caption}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white transition-colors"
            aria-label="Close lightbox"
          >
            <X size={28} />
          </button>
          {(() => {
            const item = items.find((i) => i.id === lightbox);
            return item ? (
              <img
                src={item.image_url}
                alt={item.caption || "Gallery image"}
                className="max-w-full max-h-[90vh] object-contain rounded-lg"
              />
            ) : null;
          })()}
        </div>
      )}
    </section>
  );
}
