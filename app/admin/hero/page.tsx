"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase-client";
import ImageUpload from "@/components/admin/ImageUpload";
import { Plus, Trash2, Loader2 } from "lucide-react";

interface Slide {
  id: number;
  image_url: string;
  title: string | null;
  subtitle: string | null;
  sort_order: number;
}

export default function AdminHero() {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const supabase = createClient();

  const fetchSlides = async () => {
    const { data } = await supabase
      .from("hero_slides")
      .select("*")
      .order("sort_order")
      .order("id");
    if (data) setSlides(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchSlides();
  }, []);

  const addSlide = async () => {
    setError("");
    if (!imageUrl) {
      setError("Please upload an image first");
      return;
    }
    setSaving(true);
    try {
      const { error: insertError } = await supabase.from("hero_slides").insert({
        image_url: imageUrl,
        title: title || null,
        subtitle: subtitle || null,
        sort_order: slides.length,
      });

      if (insertError) {
        setError(insertError.message);
        setSaving(false);
        return;
      }

      setTitle("");
      setSubtitle("");
      setImageUrl("");
      setSaving(false);
      fetchSlides();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add slide");
      setSaving(false);
    }
  };

  const deleteSlide = async (id: number) => {
    await supabase.from("hero_slides").delete().eq("id", id);
    fetchSlides();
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
      <h1 className="text-2xl font-bold text-grey-dark mb-8">Hero Slides</h1>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm">
          {error}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-8">
        <h2 className="font-semibold text-grey-dark mb-4">Add New Slide</h2>
        <div className="space-y-4">
          <ImageUpload
            folder="hero"
            onUpload={(url) => setImageUrl(url)}
          />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Slide title (optional)"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none text-sm"
          />
          <input
            type="text"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            placeholder="Slide subtitle (optional)"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none text-sm"
          />
          <button
            onClick={addSlide}
            disabled={!imageUrl || saving}
            className="flex items-center gap-2 px-4 py-2.5 bg-orange text-white rounded-xl hover:bg-orange-dark transition-colors disabled:opacity-50 text-sm font-medium"
          >
            {saving ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Plus size={16} />
            )}
            {saving ? "Saving..." : "Add Slide"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="bg-white rounded-2xl border border-gray-100 overflow-hidden group"
          >
            <div className="aspect-video relative overflow-hidden">
              <img
                src={slide.image_url}
                alt={slide.title || "Hero slide"}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => deleteSlide(slide.id)}
                className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
              >
                <Trash2 size={14} />
              </button>
            </div>
            <div className="p-4">
              {slide.title && (
                <p className="font-medium text-grey-dark text-sm">
                  {slide.title}
                </p>
              )}
              {slide.subtitle && (
                <p className="text-xs text-gray-500 mt-1">{slide.subtitle}</p>
              )}
            </div>
          </div>
        ))}
        {slides.length === 0 && (
          <p className="text-sm text-gray-400 col-span-full text-center py-12">
            No slides yet. Add your first slide above.
          </p>
        )}
      </div>
    </div>
  );
}
