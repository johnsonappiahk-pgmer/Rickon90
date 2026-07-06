"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase-client";
import ImageUpload from "@/components/admin/ImageUpload";
import { Loader2, Save } from "lucide-react";

export default function AdminAbout() {
  const [aboutImage, setAboutImage] = useState("");
  const [aboutText, setAboutText] = useState("");
  const [missionText, setMissionText] = useState("");
  const [visionText, setVisionText] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const supabase = createClient();

  useEffect(() => {
    supabase
      .from("site_settings")
      .select("key, value")
      .then(({ data }) => {
        if (data) {
          const map: Record<string, string> = {};
          data.forEach((s) => {
            if (s.value) map[s.key] = s.value;
          });
          setAboutImage(map.about_image || "");
          setAboutText(map.about_text || "");
          setMissionText(map.mission_text || "");
          setVisionText(map.vision_text || "");
        }
        setLoading(false);
      });
  }, []);

  const saveSetting = async (key: string, value: string) => {
    const { data: existing } = await supabase
      .from("site_settings")
      .select("id")
      .eq("key", key)
      .limit(1);

    if (existing && existing.length > 0) {
      await supabase
        .from("site_settings")
        .update({ value, updated_at: new Date().toISOString() })
        .eq("key", key);
    } else {
      await supabase.from("site_settings").insert({ key, value });
    }
  };

  const handleSave = async () => {
    setSaving(true);
    await Promise.all([
      saveSetting("about_image", aboutImage),
      saveSetting("about_text", aboutText),
      saveSetting("mission_text", missionText),
      saveSetting("vision_text", visionText),
    ]);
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
        <h1 className="text-2xl font-bold text-grey-dark">About Section</h1>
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

      <div className="space-y-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="font-semibold text-grey-dark mb-4">About Image</h2>
          <ImageUpload
            folder="about"
            currentImage={aboutImage}
            onUpload={(url) => setAboutImage(url)}
            onRemove={() => setAboutImage("")}
          />
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="font-semibold text-grey-dark mb-4">About Text</h2>
          <textarea
            value={aboutText}
            onChange={(e) => setAboutText(e.target.value)}
            rows={4}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none text-sm resize-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="font-semibold text-grey-dark mb-4">Mission</h2>
            <textarea
              value={missionText}
              onChange={(e) => setMissionText(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none text-sm resize-none"
            />
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="font-semibold text-grey-dark mb-4">Vision</h2>
            <textarea
              value={visionText}
              onChange={(e) => setVisionText(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none text-sm resize-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
