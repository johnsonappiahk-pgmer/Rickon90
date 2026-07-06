import { createClient } from "@/lib/supabase";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("contact_info")
    .select("*")
    .limit(1)
    .single();
  return NextResponse.json(data || {});
}
