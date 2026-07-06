"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase-client";
import ImageUpload from "@/components/admin/ImageUpload";
import { Loader2, ArrowLeft, Save } from "lucide-react";
import Link from "next/link";

export default function EditProduct() {
  const { id } = useParams();
  const router = useRouter();
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const supabase = createClient();

  useEffect(() => {
    supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .single()
      .then(({ data }) => {
        if (data) {
          setName(data.name);
          setCategory(data.category);
          setDescription(data.description || "");
          setImageUrl(data.image_url || "");
        }
        setLoading(false);
      });
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !category) return;
    setSaving(true);
    await supabase
      .from("products")
      .update({
        name,
        category,
        description: description || null,
        image_url: imageUrl || null,
      })
      .eq("id", id);
    router.push("/admin/products");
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
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/admin/products"
          className="p-2 text-gray-400 hover:text-orange transition-colors"
        >
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-2xl font-bold text-grey-dark">Edit Product</h1>
      </div>

      <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="font-semibold text-grey-dark mb-4">Product Image</h2>
          <ImageUpload
            folder="products"
            currentImage={imageUrl}
            onUpload={(url) => setImageUrl(url)}
            onRemove={() => setImageUrl("")}
          />
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-grey-dark mb-1.5">
              Product Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-grey-dark mb-1.5">
              Category *
            </label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-grey-dark mb-1.5">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none text-sm resize-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving || !name || !category}
          className="flex items-center gap-2 px-5 py-2.5 bg-orange text-white rounded-xl hover:bg-orange-dark transition-colors disabled:opacity-50 text-sm font-medium"
        >
          {saving ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Save size={16} />
          )}
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}
