export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  category: string;
  description: string;
  benefits: string[];
  rating: number;
  reviews: number;
  badge?: string;
  gradient: string;
  iconEmoji: string;
  inStock: boolean;
}

export const categories = ["Todos", "Sérum", "Hidratante", "Limpieza", "Protector Solar", "Contorno de Ojos", "Tónico"];

export const products: Product[] = [
  {
    id: 1,
    name: "Sérum Vitamina C Glow",
    brand: "GlowLab",
    price: 549,
    originalPrice: 699,
    category: "Sérum",
    description: "Potente sérum con 20% de vitamina C pura que ilumina, unifica el tono y protege contra el daño oxidativo.",
    benefits: ["Ilumina", "Antiedad", "Antioxidante"],
    rating: 4.9,
    reviews: 1243,
    badge: "Más Vendido",
    gradient: "from-amber-100 via-yellow-50 to-orange-100",
    iconEmoji: "✨",
    inStock: true,
  },
  {
    id: 2,
    name: "Crema Hidratante Hialurónico",
    brand: "AquaPure",
    price: 420,
    category: "Hidratante",
    description: "Hidratación profunda con ácido hialurónico triple peso molecular. Piel suave y tersa por 72 horas.",
    benefits: ["Hidratación 72h", "Anti-sequedad", "Piel suave"],
    rating: 4.8,
    reviews: 987,
    badge: "Nuevo",
    gradient: "from-blue-50 via-sky-50 to-cyan-100",
    iconEmoji: "💧",
    inStock: true,
  },
  {
    id: 3,
    name: "Gel Limpiador Suave",
    brand: "PureSkin",
    price: 285,
    category: "Limpieza",
    description: "Limpiador suave con extracto de aloe vera y niacinamida. Elimina impurezas sin alterar la barrera cutánea.",
    benefits: ["pH balanceado", "Sin jabón", "Aloe vera"],
    rating: 4.7,
    reviews: 756,
    gradient: "from-green-50 via-emerald-50 to-teal-100",
    iconEmoji: "🌿",
    inStock: true,
  },
  {
    id: 4,
    name: "Protector Solar SPF 50+",
    brand: "SolShield",
    price: 390,
    originalPrice: 450,
    category: "Protector Solar",
    description: "Fotoprotector mineral de alto espectro, textura ultraligera. No deja película blanca y es apto para todo tipo de piel.",
    benefits: ["UVA/UVB", "No comedogénico", "Invisible"],
    rating: 4.9,
    reviews: 2104,
    badge: "Top Rated",
    gradient: "from-rose-50 via-pink-50 to-fuchsia-100",
    iconEmoji: "☀️",
    inStock: true,
  },
  {
    id: 5,
    name: "Contorno de Ojos Retinol",
    brand: "GlowLab",
    price: 620,
    category: "Contorno de Ojos",
    description: "Sérum de ojos con retinol encapsulado y péptidos que reducen ojeras, bolsas y líneas de expresión.",
    benefits: ["Anti-ojeras", "Reduce bolsas", "Péptidos"],
    rating: 4.6,
    reviews: 531,
    gradient: "from-purple-50 via-violet-50 to-indigo-100",
    iconEmoji: "👁️",
    inStock: true,
  },
  {
    id: 6,
    name: "Tónico Exfoliante AHA/BHA",
    brand: "ClearGlow",
    price: 350,
    category: "Tónico",
    description: "Tónico con 10% AHA y 2% BHA que exfolia suavemente, minimiza poros y refina la textura de la piel.",
    benefits: ["Exfolia suave", "Minimiza poros", "Textura fina"],
    rating: 4.8,
    reviews: 892,
    gradient: "from-orange-50 via-amber-50 to-yellow-100",
    iconEmoji: "🧴",
    inStock: true,
  },
  {
    id: 7,
    name: "Sérum Niacinamida 10%",
    brand: "AquaPure",
    price: 299,
    category: "Sérum",
    description: "Sérum de niacinamida al 10% que minimiza poros, regula el sebo y mejora la textura de la piel.",
    benefits: ["Minimiza poros", "Control grasa", "Textura uniforme"],
    rating: 4.7,
    reviews: 1567,
    badge: "Favorito",
    gradient: "from-pink-50 via-rose-50 to-red-50",
    iconEmoji: "💊",
    inStock: true,
  },
  {
    id: 8,
    name: "Mascarilla Hidratante Overnight",
    brand: "PureSkin",
    price: 480,
    originalPrice: 560,
    category: "Hidratante",
    description: "Mascarilla de dormir con ceramidas y extracto de lavanda. Repara la barrera cutánea durante la noche.",
    benefits: ["Reparadora", "Ceramidas", "Efecto spa"],
    rating: 4.5,
    reviews: 423,
    gradient: "from-indigo-50 via-purple-50 to-pink-50",
    iconEmoji: "🌙",
    inStock: false,
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Sofía Martínez",
    role: "Rutina Diaria",
    comment: "El sérum de vitamina C transformó mi piel en solo 3 semanas. Las manchas casi han desaparecido y mi piel brilla como nunca.",
    rating: 5,
    avatar: "SM",
    product: "Sérum Vitamina C Glow",
  },
  {
    id: 2,
    name: "Valentina Ríos",
    role: "Piel Sensible",
    comment: "Finalmente encontré productos que no irritan mi piel. La crema hidratante es increíble, me dura todo el día sin necesidad de reaplicar.",
    rating: 5,
    avatar: "VR",
    product: "Crema Hidratante Hialurónico",
  },
  {
    id: 3,
    name: "Camila Torres",
    role: "Skincare Enthusiast",
    comment: "El protector solar es el mejor que he probado. Se siente ligero, no se ve blanco y no obstruye los poros. ¡Lo recomiendo a todas!",
    rating: 5,
    avatar: "CT",
    product: "Protector Solar SPF 50+",
  },
];
