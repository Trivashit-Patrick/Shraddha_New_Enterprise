import { useState, useEffect } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { ArrowRight, Zap, Shield, Headphones, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import QueryModal from "@/components/QueryModal";
import api from "@/lib/api";

const features = [
  { icon: Zap, title: "Fast response", desc: "Get quotes and product information within hours, not days." },
  { icon: Shield, title: "Quality products", desc: "All products sourced from certified manufacturers with warranty." },
  { icon: Headphones, title: "Expert support", desc: "Our technical team helps you choose the right products." },
];

export default function HomePage() {
  const { settings } = useOutletContext();
  const [featured, setFeatured] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [queryModal, setQueryModal] = useState({ open: false, product: "", colour: "" });

  useEffect(() => {
    api.get("/products?featured=true&limit=6").then(r => {
      const prods = r.data.products || [];
      // Fetch category names
      api.get("/categories").then(catRes => {
        const cats = catRes.data || [];
        const catMap = {};
        cats.forEach(c => { catMap[c.id] = c.name; });
        prods.forEach(p => { p.category_name = catMap[p.category_id] || ""; });
        setFeatured(prods);
      });
    }).catch(() => {});
    api.get("/testimonials").then(r => setTestimonials(r.data || [])).catch(() => {});
  }, []);

  return (
    <div data-testid="home-page">
      {/* Hero Section */}
      <section className="relative bg-[#111827] overflow-hidden" data-testid="hero-section">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1767294274634-613a3545e36d?w=1400"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-36">
          <div className="max-w-2xl animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-white tracking-tight leading-tight">
              Industrial & electrical products you can trust
            </h1>
            <p className="mt-4 text-base md:text-lg text-gray-300 leading-relaxed max-w-xl">
              Quality crimping tools, cable accessories, electrical components and safety equipment — delivered to your doorstep across India.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" data-testid="hero-browse-btn">
                <Button className="bg-[#f97316] hover:bg-[#ea580c] text-white rounded-xl px-6 py-2.5 text-sm font-medium">
                  Browse products <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/contact" data-testid="hero-contact-btn">
                <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-xl px-6 py-2.5 text-sm font-medium">
                  Contact us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white" data-testid="features-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((f, idx) => {
              const Icon = f.icon;
              return (
                <div
                  key={idx}
                  className={`p-6 rounded-xl border border-gray-200 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 animate-fade-in-up stagger-${idx + 1}`}
                  data-testid={`feature-card-${idx}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#f97316]" />
                  </div>
                  <h3 className="font-medium text-[#111827] mb-2">{f.title}</h3>
                  <p className="text-sm text-[#4b5563] leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featured.length > 0 && (
        <section className="py-16 bg-[#f3f4f6]" data-testid="featured-products-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-medium text-[#111827]">Featured products</h2>
                <p className="text-sm text-[#4b5563] mt-1">Our most popular and best-selling items</p>
              </div>
              <Link to="/products" data-testid="view-all-products-btn">
                <Button variant="outline" className="border-[#f97316] text-[#f97316] hover:bg-orange-50 rounded-xl text-sm hidden sm:flex">
                  View all <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map(p => (
                <ProductCard
                  key={p.id}
                  product={p}
                  whatsappNumber={settings?.whatsapp_number}
                  onSendQuery={(prod, colour) => setQueryModal({ open: true, product: prod.name, colour })}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-16 bg-white" data-testid="testimonials-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-medium text-[#111827] text-center mb-2">
              What our clients say
            </h2>
            <p className="text-sm text-[#4b5563] text-center mb-10">Trusted by businesses across India</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t, idx) => (
                <div
                  key={t.id}
                  className="p-6 rounded-xl border border-gray-200 bg-white hover:shadow-md transition-shadow"
                  data-testid={`testimonial-${idx}`}
                >
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(t.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#f97316] text-[#f97316]" />
                    ))}
                  </div>
                  <p className="text-sm text-[#4b5563] leading-relaxed mb-4 italic">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    {t.photo && (
                      <img src={t.photo} alt={t.customer_name} className="w-10 h-10 rounded-full object-cover" />
                    )}
                    <div>
                      <p className="text-sm font-medium text-[#111827]">{t.customer_name}</p>
                      <p className="text-xs text-[#4b5563]">{t.company}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Client Logos */}
      <section className="py-10 bg-[#f3f4f6] overflow-hidden" data-testid="client-logos-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-center text-[#4b5563] uppercase tracking-widest mb-6">Trusted by leading companies</p>
          <div className="flex items-center justify-center gap-12 opacity-40">
            {["Tata", "Larsen & Toubro", "Siemens", "ABB", "Schneider", "Havells"].map(name => (
              <span key={name} className="text-lg font-medium text-[#111827] whitespace-nowrap">{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#111827]" data-testid="cta-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-medium text-white mb-3">
            Need a specific product or bulk order?
          </h2>
          <p className="text-gray-400 text-sm mb-8 max-w-md mx-auto">
            Send us your requirements and our team will get back to you with the best pricing.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/products" data-testid="cta-explore-btn">
              <Button className="bg-[#f97316] hover:bg-[#ea580c] text-white rounded-xl px-6">
                Explore products
              </Button>
            </Link>
            <Link to="/contact" data-testid="cta-contact-btn">
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-xl px-6">
                Get in touch
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <QueryModal
        open={queryModal.open}
        onOpenChange={(v) => setQueryModal(p => ({...p, open: v}))}
        productName={queryModal.product}
        colourName={queryModal.colour}
      />
    </div>
  );
}
