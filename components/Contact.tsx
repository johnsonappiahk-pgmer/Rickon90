"use client";

import { useEffect, useState } from "react";
import { Phone, MapPin, ArrowRight } from "lucide-react";

interface ContactInfo {
  phone: string;
  whatsapp: string;
  address: string;
}

export default function Contact() {
  const [contact, setContact] = useState<ContactInfo>({
    phone: "",
    whatsapp: "",
    address: "",
  });

  useEffect(() => {
    fetch("/api/contact")
      .then((r) => r.json())
      .then(setContact)
      .catch(() => {});
  }, []);

  const whatsappNumber = contact.whatsapp?.replace(/\D/g, "");

  return (
    <section id="contact" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange/10 text-orange text-sm font-medium mb-4">
            Contact
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-grey-dark">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-orange to-orange-light rounded-full mx-auto mt-4" />
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h3 className="text-xl font-semibold text-grey-dark mb-6">
              Reach out to us
            </h3>
            <div className="space-y-6">
              {contact.address && (
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-orange/10 flex items-center justify-center shrink-0">
                    <MapPin size={22} className="text-orange" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Address</p>
                    <p className="text-grey-dark font-medium">
                      {contact.address}
                    </p>
                  </div>
                </div>
              )}
              {contact.phone && (
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-orange/10 flex items-center justify-center shrink-0">
                    <Phone size={22} className="text-orange" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <a
                      href={`tel:${contact.phone}`}
                      className="text-grey-dark font-medium hover:text-orange transition-colors"
                    >
                      {contact.phone}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange to-orange-dark rounded-2xl p-8 text-white flex flex-col justify-center">
            <h3 className="text-xl font-semibold mb-3">
              Chat with us on WhatsApp
            </h3>
            <p className="text-orange-100 text-sm mb-6 leading-relaxed">
              Get quick answers to your questions. We usually respond within a
              few minutes.
            </p>
            {whatsappNumber && (
              <a
                href={`https://wa.me/${whatsappNumber}?text=Hello%20Rickon90%20Enterprise%2C%20I%27d%20like%20to%20know%20more%20about%20your%20services.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-orange font-semibold px-6 py-3 rounded-xl hover:bg-orange-50 transition-colors self-start"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Send us a message
                <ArrowRight size={18} />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
