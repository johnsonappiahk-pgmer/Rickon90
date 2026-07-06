"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase-client";
import ImageUpload from "@/components/admin/ImageUpload";
import { Plus, Trash2, Loader2 } from "lucide-react";

interface Partner {
  id: number;
  name: string;
  logo_url: string;
  sort_order: number;
}

export default function AdminPartners() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [logoUrl, setLogoUrl] = useState("");

  const supabase = createClient();

  const fetchPartners = async () => {
    const { data } = await supabase
      .from("partners")
      .select("*")
      .order("sort_order")
      .order("id");
    if (data) setPartners(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchPartners();
  }, []);

  const addPartner = async () => {
    if (!name || !logoUrl) return;
    await supabase.from("partners").insert({
      name,
      logo_url: logoUrl,
      sort_order: partners.length,
    });
    setName("");
    setLogoUrl("");
    fetchPartners();
  };

  const deletePartner = async (id: number) => {
    await supabase.from("partners").delete().eq("id", id);
    fetchPartners();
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
      <h1 className="text-2xl font-bold text-grey-dark mb-8">Partners</h1>

      <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-8">
        <h2 className="font-semibold text-grey-dark mb-4">Add Partner</h2>
        <div className="space-y-4">
          <ImageUpload
            folder="partners"
            onUpload={(url) => setLogoUrl(url)}
          />
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Partner name"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none text-sm"
          />
          <button
            onClick={addPartner}
            disabled={!name || !logoUrl}
            className="flex items-center gap-2 px-4 py-2.5 bg-orange text-white rounded-xl hover:bg-orange-dark transition-colors disabled:opacity-50 text-sm font-medium"
          >
            <Plus size={16} />
            Add Partner
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {partners.map((partner) => (
          <div
            key={partner.id}
            className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-col items-center gap-3 group"
          >
            <div className="relative w-full aspect-[3/2] flex items-center justify-center">
              <img
                src={partner.logo_url}
                alt={partner.name}
                className="max-h-full max-w-full object-contain"
              />
              <button
                onClick={() => deletePartner(partner.id)}
                className="absolute top-1 right-1 p-1.5 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
              >
                <Trash2 size={12} />
              </button>
            </div>
            <p className="text-xs text-gray-500 font-medium">{partner.name}</p>
          </div>
        ))}
        {partners.length === 0 && (
          <p className="text-sm text-gray-400 col-span-full text-center py-12">
            No partners yet.
          </p>
        )}
      </div>
    </div>
  );
}
