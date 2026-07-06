"use client";

import { useEffect, useState } from "react";

interface HeroSlide {
  id: number;
  image_url: string;
  title: string | null;
  subtitle: string | null;
}

export default function Hero() {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch("/api/hero")
      .then((r) => r.json())
      .then((data) => {
        setSlides(data);
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  if (!loaded) {
    return (
      <section id="hero" className="h-screen flex items-center justify-center bg-gray-100">
        <div className="w-10 h-10 border-4 border-orange border-t-transparent rounded-full animate-spin" />
      </section>
    );
  }

  return (
    <section id="hero" className="relative h-screen overflow-hidden">
      {slides.length === 0 ? (
        <div className="absolute inset-0 bg-gradient-to-br from-grey-dark to-grey-light flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-4xl md:text-7xl font-bold text-white mb-4">
              Rickon90 <span className="text-orange">Enterprise</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
              Your trusted partner in building and construction
            </p>
          </div>
        </div>
      ) : (
        <>
          {slides.map((slide, i) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                i === current ? "opacity-100" : "opacity-0"
              }`}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.image_url})` }}
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center px-4 max-w-4xl">
              <h1 className="text-4xl md:text-7xl font-bold text-white mb-4 leading-tight">
                Rickon90 <span className="text-orange">Enterprise</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-8">
                Your trusted partner in building and construction
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a
                  href="#about"
                  className="inline-block px-8 py-3 bg-orange text-white rounded-full font-medium hover:bg-orange-dark transition-colors shadow-lg shadow-orange/25"
                >
                  Our Services
                </a>
                <a
                  href="#contact"
                  className="inline-block px-8 py-3 border-2 border-white/30 text-white rounded-full font-medium hover:bg-white/10 hover:border-white/50 transition-colors"
                >
                  Get in Touch
                </a>
              </div>
            </div>
          </div>
          {slides.length > 1 && (
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    i === current ? "bg-orange" : "bg-white/40 hover:bg-white/70"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
