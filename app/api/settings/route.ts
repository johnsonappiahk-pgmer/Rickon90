import { createClient } from "@/lib/supabase";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const supabase = await createClient();
  const { data } = await supabase.from("site_settings").select("key, value");
  const settings: Record<string, string> = {};
  (data || []).forEach((s: { key: string; value: string | null }) => {
    if (s.value) settings[s.key] = s.value;
  });
  return NextResponse.json(settings);
}
