import { createClient } from "./supabase-client";

export async function uploadImage(
  bucket: string,
  file: File,
  folder: string = ""
): Promise<{ url: string | null; error: string | null }> {
  try {
    const supabase = createClient();
    const ext = file.name.split(".").pop();
    const fileName = `${folder ? folder + "/" : ""}${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(fileName, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      return { url: null, error: `Upload failed: ${uploadError.message}` };
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from(bucket).getPublicUrl(fileName);

    return { url: publicUrl, error: null };
  } catch (err) {
    return {
      url: null,
      error: `Unexpected error: ${err instanceof Error ? err.message : "Unknown error"}`,
    };
  }
}
