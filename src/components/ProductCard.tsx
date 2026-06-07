import { motion } from "framer-motion";
import { ShoppingCart, Star, Heart } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/hooks/useCart";
import { useState } from "react";
import { toast } from "sonner";

interface Props {
  product: Product;
  index?: number;
}

/* @section: product-card */
export default function ProductCard({ product, index = 0 }: Props) {
  const { addItem, openCart } = useCart();
  const [wished, setWished] = useState(false);

  const handleAdd = () => {
    if (!product.inStock) return;
    addItem(product);
    toast.success(`${product.name} agregado al carrito`, {
      description: `$${product.price} MXN`,
      action: { label: "Ver carrito", onClick: openCart },
    });
  };

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-shadow duration-300"
      style={{ boxShadow: "0 4px 20px -4px color-mix(in srgb, var(--primary) 10%, transparent)" }}
    >
      {/* Product visual */}
      <div className={`relative h-52 bg-gradient-to-br ${product.gradient} flex items-center justify-center overflow-hidden`}>
        <span className="text-7xl select-none transition-transform duration-500 group-hover:scale-110">
          {product.iconEmoji}
        </span>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className="px-2.5 py-0.5 rounded-full bg-primary text-primary-foreground text-[11px] font-semibold shadow-sm">
              {product.badge}
            </span>
          )}
          {discount && (
            <span className="px-2.5 py-0.5 rounded-full bg-destructive text-destructive-foreground text-[11px] font-semibold">
              -{discount}%
            </span>
          )}
          {!product.inStock && (
            <span className="px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground text-[11px] font-semibold">
              Agotado
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={() => setWished((v) => !v)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-background/70 flex items-center justify-center transition-all duration-200 hover:bg-background hover:scale-110"
        >
          <Heart
            className={`w-4 h-4 transition-colors duration-200 ${wished ? "fill-destructive text-destructive" : "text-muted-foreground"}`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground font-medium">{product.brand}</p>
            <h3 className="font-semibold text-foreground text-sm leading-snug mt-0.5 line-clamp-2">
              {product.name}
            </h3>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1.5 my-2">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-muted"}`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground font-medium">
            {product.rating} ({product.reviews.toLocaleString()})
          </span>
        </div>

        {/* Description */}
        <p className="text-xs text-muted-foreground line-clamp-2 mb-3 leading-relaxed">
          {product.description}
        </p>

        {/* Benefits */}
        <div className="flex flex-wrap gap-1 mb-3">
          {product.benefits.map((b) => (
            <span key={b} className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-[11px] font-medium">
              {b}
            </span>
          ))}
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-border">
          <div>
            <span className="text-lg font-bold text-foreground">${product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground line-through ml-1.5">
                ${product.originalPrice}
              </span>
            )}
            <span className="text-xs text-muted-foreground ml-1">MXN</span>
          </div>

          <motion.button
            whileTap={{ scale: 0.93 }}
            onClick={handleAdd}
            disabled={!product.inStock}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
              product.inStock
                ? "bg-primary text-primary-foreground hover:opacity-90 shadow-sm"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            }`}
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            {product.inStock ? "Agregar" : "Agotado"}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
