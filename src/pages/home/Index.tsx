import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Truck, Shield, RefreshCw, Leaf, Instagram, Facebook, Twitter, ArrowRight, Mail, ChevronDown, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import ProductCard from "@/components/ProductCard";
import { products, categories, testimonials } from "@/data/products";

/* @section: home-page */
export default function Index() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [email, setEmail] = useState("");

  const filtered =
    activeCategory === "Todos"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <CartDrawer />

      {/* ─────────── HERO ─────────── */}
      {/* @section: hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/8 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 -left-16 w-72 h-72 rounded-full bg-accent/10 blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 py-20 md:py-28 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-semibold text-primary tracking-wide uppercase">Skincare Premium · 100% Natural</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-light leading-tight text-foreground mb-5"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Tu piel merece<br />
              <span className="text-primary font-semibold italic">lo mejor</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed"
            >
              Descubre nuestra colección de productos de piel premium, formulados con ingredientes activos de máxima eficacia. Ciencia y naturaleza en perfecta armonía.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3 justify-center"
            >
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 active:scale-[0.98] transition-all duration-200 shadow-md"
                style={{ boxShadow: "0 4px 16px color-mix(in srgb, var(--primary) 30%, transparent)" }}
              >
                Explorar Colección
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#benefits"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-border text-foreground font-semibold text-sm hover:bg-muted transition-colors duration-200"
              >
                Conocer más
                <ChevronDown className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center justify-center gap-8 mt-12 pt-8 border-t border-border"
            >
              {[
                { value: "50K+", label: "Clientas felices" },
                { value: "100%", label: "Natural" },
                { value: "4.9★", label: "Calificación" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl font-bold text-foreground" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────── BENEFITS STRIP ─────────── */}
      {/* @section: benefits */}
      <section id="benefits" className="bg-muted/40 border-y border-border">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Truck, title: "Envío Gratis", desc: "En pedidos +$800 MXN" },
              { icon: Shield, title: "100% Seguro", desc: "Pagos encriptados" },
              { icon: RefreshCw, title: "30 Días Devolución", desc: "Sin preguntas" },
              { icon: Leaf, title: "Clean Beauty", desc: "Sin parabenos ni sulfatos" },
            ].map(({ icon: Icon, title, desc }) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 p-3"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{title}</p>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── PRODUCTS ─────────── */}
      {/* @section: products-grid */}
      <section id="products" className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs font-semibold uppercase tracking-widest text-primary mb-2"
            >
              Nuestra Colección
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-light text-foreground"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Productos Destacados
            </motion.h2>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted text-muted-foreground hover:bg-secondary hover:text-secondary-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              <p>No hay productos en esta categoría.</p>
            </div>
          )}
        </div>
      </section>

      {/* ─────────── ROUTINE STEPS ─────────── */}
      {/* @section: routine-steps */}
      <section className="py-16 bg-gradient-to-r from-primary/8 via-accent/8 to-primary/8 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Skincare Tips</p>
            <h2 className="text-3xl md:text-4xl font-light text-foreground" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Tu Rutina Perfecta
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 text-center max-w-3xl mx-auto">
            {[
              { step: "01", title: "Limpia", desc: "Comienza con nuestro gel limpiador suave para eliminar impurezas sin alterar el pH.", emoji: "🫧" },
              { step: "02", title: "Trata", desc: "Aplica sérum de vitamina C o niacinamida según tu tipo de piel y necesidades.", emoji: "💧" },
              { step: "03", title: "Protege", desc: "Finaliza con hidratante y protector solar SPF 50+ para una protección completa.", emoji: "✨" },
            ].map(({ step, title, desc, emoji }) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col items-center gap-3 p-6"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-3xl">
                  {emoji}
                </div>
                <span className="text-xs font-mono text-primary font-semibold">PASO {step}</span>
                <h3 className="text-xl font-semibold text-foreground" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── TESTIMONIALS ─────────── */}
      {/* @section: testimonials */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Lo que dicen</p>
            <h2 className="text-3xl md:text-4xl font-light text-foreground" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Reseñas Reales
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl border border-border p-5"
                style={{ boxShadow: "0 4px 20px -4px color-mix(in srgb, var(--primary) 8%, transparent)" }}
              >
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">"{t.comment}"</p>
                <div className="flex items-center gap-3 pt-3 border-t border-border">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.product}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── NEWSLETTER ─────────── */}
      {/* @section: newsletter */}
      <section className="py-16 bg-primary/6 border-y border-border">
        <div className="container mx-auto px-4 max-w-lg text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-12 h-12 rounded-2xl bg-primary/15 flex items-center justify-center mx-auto mb-4">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-2xl font-semibold text-foreground mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Únete a la Comunidad Glow
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Recibe consejos de skincare, rutinas personalizadas y un <strong>10% de descuento</strong> en tu primera compra.
            </p>
            <form
              onSubmit={(e) => { e.preventDefault(); setEmail(""); }}
              className="flex gap-2"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                required
                className="flex-1 px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Suscribirse
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* ─────────── FOOTER ─────────── */}
      {/* @section: footer */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center">
                  <Sparkles className="w-3.5 h-3.5 text-primary-foreground" />
                </div>
                <span className="font-semibold text-foreground" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Glow<span className="text-primary">Skin</span>
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                Productos de piel premium con ingredientes activos de máxima eficacia. Tu piel, nuestra pasión.
              </p>
              <div className="flex gap-2">
                {[Instagram, Facebook, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary/10 transition-colors">
                    <Icon className="w-3.5 h-3.5 text-muted-foreground" />
                  </a>
                ))}
              </div>
            </div>

            {[
              { title: "Tienda", links: ["Todos los Productos", "Sérum", "Hidratantes", "Limpieza", "Protectores"] },
              { title: "Ayuda", links: ["Guía de Rutinas", "Ingredientes", "FAQ", "Contacto", "Devoluciones"] },
              { title: "Empresa", links: ["Sobre Nosotros", "Sostenibilidad", "Blog", "Trabaja con Nosotros"] },
            ].map(({ title, links }) => (
              <div key={title}>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-foreground mb-3">{title}</h4>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">© 2024 GlowSkin. Todos los derechos reservados.</p>
            <div className="flex gap-4">
              {["Privacidad", "Términos", "Cookies"].map((item) => (
                <a key={item} href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
