import { createClient } from "@/lib/supabase";
import { NextResponse } from "next/server";

export async function GET() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("hero_slides")
    .select("*")
    .order("sort_order")
    .order("id");
  return NextResponse.json(data || []);
}
