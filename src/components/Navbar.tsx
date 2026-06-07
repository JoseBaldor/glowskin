import { ShoppingBag, Sparkles, Menu, X, Search } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* @section: navbar */
export default function Navbar() {
  const { totalItems, toggleCart } = useCart();
  const count = totalItems();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = ["Inicio", "Productos", "Rutinas", "Ingredientes", "Sobre Nosotros"];

  return (
    <header className="sticky top-0 z-50 bg-background/90 border-b border-border shadow-sm" style={{ backdropFilter: "blur(12px)" }}>
      <div className="container mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-md">
            <Sparkles className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-semibold text-lg text-foreground tracking-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Glow<span className="text-primary">Skin</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button className="hidden md:flex items-center justify-center w-9 h-9 rounded-full hover:bg-muted transition-colors">
            <Search className="w-4 h-4 text-muted-foreground" />
          </button>

          {/* Cart */}
          <button
            onClick={toggleCart}
            className="relative flex items-center justify-center w-9 h-9 rounded-full hover:bg-muted transition-colors"
          >
            <ShoppingBag className="w-5 h-5 text-foreground" />
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key="badge"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center"
                >
                  {count > 9 ? "9+" : count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Mobile menu */}
          <button
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-full hover:bg-muted transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-border bg-background"
          >
            <nav className="flex flex-col px-4 py-3 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
