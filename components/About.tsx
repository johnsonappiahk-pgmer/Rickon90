"use client";

import { useEffect, useState } from "react";
import { Building2, Award, Users } from "lucide-react";

interface AboutData {
  about_image: string;
  about_text: string;
  mission_text: string;
  vision_text: string;
}

export default function About() {
  const [data, setData] = useState<AboutData | null>(null);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then(setData)
      .catch(() => {});
  }, []);

  return (
    <section id="about" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange/10 text-orange text-sm font-medium mb-4">
            About Us
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-grey-dark">
            Who We Are
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-orange to-orange-light rounded-full mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative group">
            {data?.about_image ? (
              <div className="relative overflow-hidden rounded-2xl shadow-xl">
                <img
                  src={data.about_image}
                  alt="About Rickon90"
                  className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ) : (
              <div className="w-full h-[400px] rounded-2xl bg-gradient-to-br from-orange/20 to-orange/5 flex items-center justify-center">
                <Building2 size={64} className="text-orange/40" />
              </div>
            )}
          </div>

          <div className="space-y-6">
            <p className="text-gray-600 leading-relaxed text-lg">
              {data?.about_text ||
                "Rickon90 Enterprise is a trusted name in the building and construction industry."}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-5 rounded-xl bg-white shadow-sm border border-gray-100">
                <div className="w-10 h-10 rounded-lg bg-orange/10 flex items-center justify-center mb-3">
                  <Award size={20} className="text-orange" />
                </div>
                <h3 className="font-semibold text-grey-dark mb-1">Mission</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {data?.mission_text || "To deliver excellence in construction."}
                </p>
              </div>
              <div className="p-5 rounded-xl bg-white shadow-sm border border-gray-100">
                <div className="w-10 h-10 rounded-lg bg-orange/10 flex items-center justify-center mb-3">
                  <Users size={20} className="text-orange" />
                </div>
                <h3 className="font-semibold text-grey-dark mb-1">Vision</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {data?.vision_text || "To lead the industry with integrity."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
