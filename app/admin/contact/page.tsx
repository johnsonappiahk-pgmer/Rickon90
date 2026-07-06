"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase-client";
import { Loader2, Save } from "lucide-react";

export default function AdminContact() {
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [contactId, setContactId] = useState<number | null>(null);

  const supabase = createClient();

  useEffect(() => {
    supabase
      .from("contact_info")
      .select("*")
      .limit(1)
      .single()
      .then(({ data }) => {
        if (data) {
          setPhone(data.phone || "");
          setWhatsapp(data.whatsapp || "");
          setAddress(data.address || "");
          setContactId(data.id);
        }
        setLoading(false);
      });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    if (contactId) {
      await supabase
        .from("contact_info")
        .update({ phone, whatsapp, address })
        .eq("id", contactId);
    } else {
      const { data } = await supabase
        .from("contact_info")
        .insert({ phone, whatsapp, address })
        .select("id")
        .single();
      if (data) setContactId(data.id);
    }
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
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
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-grey-dark">Contact Info</h1>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 bg-orange text-white rounded-xl hover:bg-orange-dark transition-colors disabled:opacity-50 text-sm font-medium"
        >
          {saving ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Save size={16} />
          )}
          {saved ? "Saved!" : saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      <div className="max-w-2xl bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-grey-dark mb-1.5">
            Phone Number
          </label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+233000000000"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-grey-dark mb-1.5">
            WhatsApp Number
          </label>
          <input
            type="text"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="+233000000000"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-grey-dark mb-1.5">
            Address
          </label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Accra, Ghana"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none text-sm"
          />
        </div>
      </div>
    </div>
  );
}
