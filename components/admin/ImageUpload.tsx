"use client";

import { useState, useRef } from "react";
import { Upload, X, Loader2 } from "lucide-react";
import { uploadImage } from "@/lib/upload";

interface ImageUploadProps {
  bucket?: string;
  folder?: string;
  currentImage?: string | null;
  onUpload: (url: string) => void;
  onRemove?: () => void;
}

export default function ImageUpload({
  bucket = "images",
  folder = "",
  currentImage,
  onUpload,
  onRemove,
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [lastUploaded, setLastUploaded] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setPreview(null);

    try {
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);
      setUploading(true);

      const result = await uploadImage(bucket, file, folder);
      setUploading(false);

      if (result.error) {
        setError(result.error);
        URL.revokeObjectURL(objectUrl);
        setPreview(null);
        return;
      }

      if (result.url) {
        setLastUploaded(result.url);
        onUpload(result.url);
        URL.revokeObjectURL(objectUrl);
        setPreview(null);
      }
    } catch (err) {
      setUploading(false);
      setPreview(null);
      setError(err instanceof Error ? err.message : "Upload failed unexpectedly");
    }
  };

  const currentSrc = preview || lastUploaded || currentImage;
  const hasImage = !!currentSrc;

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        className="hidden"
        onChange={handleFile}
      />

      {error && (
        <div className="mb-3 p-3 rounded-lg bg-red-50 border border-red-100 text-red-600 text-sm">
          {error}
        </div>
      )}

      {hasImage ? (
        <div className="relative group rounded-xl overflow-hidden border border-gray-200">
          <img
            src={currentSrc}
            alt="Preview"
            className="w-full h-48 object-cover"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="p-2 bg-white/90 rounded-lg hover:bg-white transition-colors disabled:opacity-50"
            >
              {uploading ? (
                <Loader2 size={18} className="animate-spin text-orange" />
              ) : (
                <Upload size={18} className="text-grey-dark" />
              )}
            </button>
            {onRemove && (
              <button
                type="button"
                onClick={onRemove}
                className="p-2 bg-white/90 rounded-lg hover:bg-white transition-colors"
              >
                <X size={18} className="text-red-500" />
              </button>
            )}
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="w-full h-48 rounded-xl border-2 border-dashed border-gray-200 hover:border-orange/50 transition-colors flex flex-col items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
        >
          {uploading ? (
            <>
              <Loader2 size={24} className="animate-spin text-orange" />
              <span className="text-sm text-gray-500">Uploading...</span>
            </>
          ) : (
            <>
              <Upload size={24} className="text-gray-300" />
              <span className="text-sm text-gray-400">Click to upload image</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}
