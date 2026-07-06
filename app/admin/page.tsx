"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase-client";
import {
  Package,
  Images,
  Image,
  Handshake,
  Loader2,
} from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
  const [counts, setCounts] = useState({
    products: 0,
    gallery: 0,
    slides: 0,
    partners: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();
    Promise.all([
      supabase.from("products").select("*", { count: "exact", head: true }),
      supabase.from("gallery").select("*", { count: "exact", head: true }),
      supabase.from("hero_slides").select("*", { count: "exact", head: true }),
      supabase.from("partners").select("*", { count: "exact", head: true }),
    ]).then(([products, gallery, slides, partners]) => {
      setCounts({
        products: products.count || 0,
        gallery: gallery.count || 0,
        slides: slides.count || 0,
        partners: partners.count || 0,
      });
      setLoading(false);
    });
  }, []);

  const cards = [
    { label: "Hero Slides", count: counts.slides, icon: Image, href: "/admin/hero", color: "bg-purple-500" },
    { label: "Partners", count: counts.partners, icon: Handshake, href: "/admin/partners", color: "bg-blue-500" },
    { label: "Products", count: counts.products, icon: Package, href: "/admin/products", color: "bg-orange" },
    { label: "Gallery", count: counts.gallery, icon: Images, href: "/admin/gallery", color: "bg-green-500" },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 size={24} className="animate-spin text-orange" />
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-grey-dark mb-1">Dashboard</h1>
      <p className="text-sm text-gray-500 mb-8">
        Welcome back! Here&apos;s an overview of your site.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.href}
              href={card.href}
              className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md transition-shadow"
            >
              <div
                className={`w-12 h-12 rounded-xl ${card.color} bg-opacity-10 flex items-center justify-center mb-4`}
              >
                <Icon size={22} className="text-white" />
              </div>
              <p className="text-3xl font-bold text-grey-dark">{card.count}</p>
              <p className="text-sm text-gray-500 mt-1">{card.label}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
