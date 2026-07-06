"use client";

import { useEffect, useState } from "react";
import { Package, ChevronDown, ChevronUp } from "lucide-react";

interface Product {
  id: number;
  name: string;
  category: string;
  description: string | null;
  image_url: string | null;
}

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section id="products" className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-orange border-t-transparent rounded-full animate-spin" />
        </div>
      </section>
    );
  }

  if (products.length === 0) return null;

  const grouped = products.reduce<Record<string, Product[]>>((acc, p) => {
    (acc[p.category] = acc[p.category] || []).push(p);
    return acc;
  }, {});

  return (
    <section id="products" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange/10 text-orange text-sm font-medium mb-4">
            Products
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-grey-dark">
            What We Offer
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-orange to-orange-light rounded-full mx-auto mt-4" />
        </div>

        <div className="space-y-6">
          {Object.entries(grouped).map(([category, items]) => (
            <div
              key={category}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() =>
                  setExpanded(expanded === category ? null : category)
                }
                className="w-full flex items-center justify-between p-6 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange/10 flex items-center justify-center">
                    <Package size={20} className="text-orange" />
                  </div>
                  <span className="font-semibold text-lg text-grey-dark">
                    {category}
                  </span>
                  <span className="text-sm text-gray-400 bg-gray-100 px-2.5 py-0.5 rounded-full">
                    {items.length}
                  </span>
                </div>
                {expanded === category ? (
                  <ChevronUp size={20} className="text-gray-400" />
                ) : (
                  <ChevronDown size={20} className="text-gray-400" />
                )}
              </button>

              {expanded === category && (
                <div className="px-6 pb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in">
                  {items.map((product) => (
                    <div
                      key={product.id}
                      className="group rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300"
                    >
                      <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                        {product.image_url ? (
                          <img
                            src={product.image_url}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Package size={32} className="text-gray-300" />
                          </div>
                        )}
                      </div>
                      <div className="p-4">
                        <h4 className="font-semibold text-grey-dark mb-1">
                          {product.name}
                        </h4>
                        {product.description && (
                          <p className="text-sm text-gray-500 leading-relaxed">
                            {product.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
