"use client";

import { useEffect, useState } from "react";

interface Partner {
  id: number;
  name: string;
  logo_url: string;
}

export default function Partners() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/partners")
      .then((r) => r.json())
      .then((data) => {
        setPartners(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return null;

  const items = partners.length > 0 ? [...partners, ...partners] : [];

  if (items.length === 0) return null;

  return (
    <section id="partners" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange/10 text-orange text-sm font-medium mb-4">
            Partners
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-grey-dark">
            Trusted By
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-orange to-orange-light rounded-full mx-auto mt-4" />
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div className="flex gap-16 animate-scroll">
          {items.map((partner, i) => (
            <div
              key={`${partner.id}-${i}`}
              className="flex-shrink-0 flex items-center justify-center h-24 px-8"
            >
              <img
                src={partner.logo_url}
                alt={partner.name}
                className="max-h-full max-w-[160px] object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
