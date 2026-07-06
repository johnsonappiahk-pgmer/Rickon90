"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase-client";
import ImageUpload from "@/components/admin/ImageUpload";
import { Plus, Trash2, Loader2 } from "lucide-react";

interface GalleryItem {
  id: number;
  image_url: string;
  caption: string | null;
}

export default function AdminGallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [caption, setCaption] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const supabase = createClient();

  const fetchGallery = async () => {
    const { data } = await supabase
      .from("gallery")
      .select("*")
      .order("id", { ascending: false });
    if (data) setItems(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const addItem = async () => {
    if (!imageUrl) return;
    await supabase
      .from("gallery")
      .insert({ image_url: imageUrl, caption: caption || null });
    setCaption("");
    setImageUrl("");
    fetchGallery();
  };

  const deleteItem = async (id: number) => {
    await supabase.from("gallery").delete().eq("id", id);
    fetchGallery();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 size={24} className="animate-spin text-orange" />
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-grey-dark mb-8">Gallery</h1>

      <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-8">
        <h2 className="font-semibold text-grey-dark mb-4">Add Image</h2>
        <div className="space-y-4">
          <ImageUpload folder="gallery" onUpload={(url) => setImageUrl(url)} />
          <input
            type="text"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Caption (optional)"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none text-sm"
          />
          <button
            onClick={addItem}
            disabled={!imageUrl}
            className="flex items-center gap-2 px-4 py-2.5 bg-orange text-white rounded-xl hover:bg-orange-dark transition-colors disabled:opacity-50 text-sm font-medium"
          >
            <Plus size={16} />
            Add to Gallery
          </button>
        </div>
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="break-inside-avoid bg-white rounded-2xl border border-gray-100 overflow-hidden group"
          >
            <div className="relative">
              <img
                src={item.image_url}
                alt={item.caption || "Gallery image"}
                className="w-full object-cover"
              />
              <button
                onClick={() => deleteItem(item.id)}
                className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
              >
                <Trash2 size={14} />
              </button>
            </div>
            {item.caption && (
              <div className="px-4 py-3">
                <p className="text-xs text-gray-500">{item.caption}</p>
              </div>
            )}
          </div>
        ))}
        {items.length === 0 && (
          <p className="text-sm text-gray-400 col-span-full text-center py-12">
            No gallery images yet.
          </p>
        )}
      </div>
    </div>
  );
}
