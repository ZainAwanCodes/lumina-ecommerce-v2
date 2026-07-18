import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  X,
  Star,
  ShoppingBag,
  Heart,
  Truck,
  ShieldCheck,
  Share2,
  ChevronDown,
  Plus,
  Award,
  Sparkles,
  Package,
  Tag,
  Check,
  Globe,
  Zap,
} from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import type { Product } from "../types/product";
import { useStore } from "../store/useStore";
import { toast } from "sonner";

// ─── Helper Functions ─────────────────────────────────────────────────────────

function getBadge(product: Product): { label: string; color: string } {
  if (product.discount && product.discount > 0)
    return { label: `${product.discount}% OFF`, color: "from-rose-500 to-orange-400" };
  if (product.rating >= 4.8)
    return { label: "Bestseller", color: "from-amber-500 to-yellow-400" };
  if (product.stock <= 6)
    return { label: "Limited Edition", color: "from-brand-primary to-brand-secondary" };
  return { label: "New Arrival", color: "from-emerald-500 to-teal-400" };
}

function getTagline(product: Product): string {
  const map: Record<string, string> = {
    Lighting: "Illuminate your space with artisan precision.",
    Audio: "Sound that moves you, deeply.",
    Objects: "Crafted to outlast every trend.",
    Textiles: "Woven with care. Worn with pride.",
    Wearables: "Technology meets refined design.",
    Aroma: "A scent for every quiet moment.",
  };
  return map[product.category] ?? "Designed to inspire. Built to last.";
}

function getFeatures(product: Product) {
  return [
    {
      Icon: Award,
      title: "Premium Craftsmanship",
      desc: `${product.brand} blends heritage techniques with modern precision to deliver objects built to endure.`,
    },
    {
      Icon: Truck,
      title: "Free Worldwide Shipping",
      desc: "Complimentary shipping on orders over $150. Arrives in premium packaging worthy of the piece inside.",
    },
    {
      Icon: ShieldCheck,
      title: "5-Year Quality Guarantee",
      desc: "Every piece is backed by our comprehensive quality promise. If something is wrong, we make it right.",
    },
  ];
}

function getReviews(product: Product) {
  return [
    {
      name: "Sophia R.",
      rating: 5,
      text: `The ${product.name} exceeded every expectation. The quality is unreal — you can tell this was made by people who genuinely care.`,
      helpful: 42,
    },
    {
      name: "Marcus T.",
      rating: 5,
      text: `Worth every penny. I've been searching the ${product.category} space for something that doesn't feel cheap or mass-produced. This is it.`,
      helpful: 31,
    },
    {
      name: "Aiko N.",
      rating: 4,
      text: `Beautiful object, fast shipping, and the unboxing alone felt like an experience. Highly recommend for anyone who values design.`,
      helpful: 18,
    },
  ];
}

function getFAQs(product: Product) {
  return [
    {
      q: "What is the return policy?",
      a: "We offer a 30-day hassle-free return policy. If you're not completely satisfied, contact us and we'll arrange a return at no extra cost.",
    },
    {
      q: `Is the ${product.name} covered by warranty?`,
      a: `Yes. All ${product.brand} products come with a 5-year quality guarantee covering manufacturing defects and material failures.`,
    },
    {
      q: "How long does shipping take?",
      a: "Standard delivery takes 3–5 business days. Express options are available at checkout. All orders are dispatched within 24 hours of placement.",
    },
    {
      q: "Is this product ethically sourced?",
      a: `${product.brand} is committed to responsible sourcing and sustainable production practices. All materials meet our strict ethical standards.`,
    },
  ];
}

// ─── Reveal Wrapper (scroll-triggered) ───────────────────────────────────────

function Reveal({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "right";
}) {
  const initial = {
    opacity: 0,
    y: direction === "up" ? 36 : 0,
    x: direction === "left" ? -36 : direction === "right" ? 36 : 0,
  };
  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Stars ────────────────────────────────────────────────────────────────────

function Stars({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`${size === "sm" ? "size-3.5" : "size-4"} ${
            i < Math.round(rating) ? "fill-amber-400 text-amber-400" : "text-slate-300"
          }`}
        />
      ))}
    </div>
  );
}

// ─── FAQ Accordion Item ───────────────────────────────────────────────────────

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-slate-200/60 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-5 text-left text-sm font-semibold text-slate-800 transition-colors hover:text-brand-primary"
        aria-expanded={open}
      >
        <span>{q}</span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.28 }}>
          <Plus className="size-4 shrink-0 text-slate-400" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm leading-relaxed text-slate-500">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Section Label ────────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-brand-primary">
      {children}
    </span>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

interface Props {
  product: Product | null;
  onClose: () => void;
}

export function ProductShowcase({ product, onClose }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const addToCart = useStore((s) => s.addToCart);
  const favorites = useStore((s) => s.favorites);
  const toggleFavorite = useStore((s) => s.toggleFavorite);
  const allProducts = useStore((s) => s.products);

  const isFav = product ? favorites.includes(product.id) : false;

  const related = product
    ? allProducts
        .filter((p) => p.category === product.category && p.id !== product.id)
        .slice(0, 6)
    : [];

  // Parallax: hero image floats up slightly as user scrolls
  const { scrollY: overlayScroll } = useScroll({ container: scrollRef });
  const heroImgY = useTransform(overlayScroll, [0, 600], [0, 90]);

  // Lock body scroll + ESC to close
  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  if (!product) return null;

  const badge = getBadge(product);
  const tagline = getTagline(product);
  const features = getFeatures(product);
  const reviews = getReviews(product);
  const faqs = getFAQs(product);
  const originalPrice = product.discount
    ? Math.round(product.price / (1 - product.discount / 100))
    : null;

  const handleAddToCart = () => {
    addToCart(product.id);
    toast.success(`${product.name} added to cart`);
  };

  const handleShare = () => {
    const url = `${window.location.origin}/product/${product.slug}`;
    navigator.clipboard
      .writeText(url)
      .then(() => toast.success("Link copied to clipboard"))
      .catch(() => toast.success("Share: " + url));
  };

  return (
    <>
      {/* ── Backdrop ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[99] bg-slate-900/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* ── Showcase Panel ── */}
      <motion.div
        ref={scrollRef}
        initial={{ opacity: 0, y: "6%" }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: "6%" }}
        transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        className="fixed inset-x-0 bottom-0 top-[3%] z-[100] overflow-y-auto overscroll-contain rounded-t-[32px] bg-brand-bg"
        style={{ scrollbarWidth: "none" }}
      >
        {/* ── Sticky Close Button ── */}
        <button
          onClick={onClose}
          aria-label="Close product showcase"
          className="fixed right-5 top-5 z-[110] grid size-10 place-items-center rounded-full bg-white/90 shadow-lg backdrop-blur-md transition-all duration-200 hover:rotate-90 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
        >
          <X className="size-4 text-slate-700" />
        </button>

        {/* ══════════════════════════════════════════════════════════════════
            SECTION 1 — HERO
        ══════════════════════════════════════════════════════════════════ */}
        <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pb-24 pt-16">
          {/* Ambient gradient orbs */}
          <div className="pointer-events-none absolute -left-60 -top-40 size-[700px] rounded-full bg-brand-lavender/30 blur-[140px]" />
          <div className="pointer-events-none absolute -right-60 top-10 size-[600px] rounded-full bg-brand-coral/20 blur-[120px]" />
          <div className="pointer-events-none absolute bottom-0 left-1/2 size-[500px] -translate-x-1/2 rounded-full bg-brand-sky/20 blur-[120px]" />

          <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">

            {/* Left — Product Image */}
            <motion.div className="relative flex items-center justify-center" style={{ y: heroImgY }}>
              {/* Glow halo */}
              <div className="absolute size-[85%] rounded-full bg-gradient-to-br from-brand-primary/25 to-brand-secondary/25 blur-[60px]" />

              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-full max-w-[420px]"
              >
                {/* Main image card */}
                <div className="relative aspect-square overflow-hidden rounded-[44px] shadow-[0_40px_80px_-20px_rgba(99,102,241,0.35)] ring-1 ring-white/70">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                  {/* Glass sheen */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-slate-900/10" />
                </div>

                {/* Badge chip */}
                <motion.div
                  initial={{ scale: 0, rotate: -15 }}
                  animate={{ scale: 1, rotate: -7 }}
                  transition={{ delay: 0.55, type: "spring", stiffness: 280, damping: 18 }}
                  className={`absolute -right-3 -top-3 rounded-2xl bg-gradient-to-r ${badge.color} px-4 py-2 text-xs font-bold text-white shadow-xl`}
                >
                  {badge.label}
                </motion.div>

                {/* Floating mini spec card */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                  className="glass absolute -bottom-4 -left-4 rounded-2xl px-4 py-3 shadow-lg"
                >
                  <div className="flex items-center gap-2">
                    <Stars rating={product.rating} />
                    <span className="text-xs font-bold text-slate-700">{product.rating.toFixed(1)}</span>
                  </div>
                  <p className="mt-0.5 text-[10px] font-semibold text-slate-500">
                    {product.stock > 0 ? `${product.stock} in stock` : "Sold out"}
                  </p>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right — Product Info */}
            <div className="flex flex-col">
              <motion.span
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="text-[11px] font-bold uppercase tracking-widest text-brand-primary"
              >
                {product.category} · {product.brand}
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 text-4xl font-extrabold leading-none tracking-tight sm:text-5xl lg:text-6xl"
              >
                {product.name}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 text-lg leading-relaxed text-slate-500"
              >
                {tagline}
              </motion.p>

              {/* Price */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.36 }}
                className="mt-6 flex items-baseline gap-3"
              >
                <span className="text-4xl font-extrabold text-slate-900">${product.price}</span>
                {originalPrice && (
                  <span className="text-lg font-medium text-slate-400 line-through">
                    ${originalPrice}
                  </span>
                )}
              </motion.div>

              {/* Guarantees row */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42 }}
                className="mt-4 flex flex-wrap gap-4 text-[11px] font-semibold text-slate-500"
              >
                <span className="flex items-center gap-1.5">
                  <Check className="size-3.5 text-emerald-500" /> Free shipping over $150
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="size-3.5 text-emerald-500" /> 30-day returns
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="size-3.5 text-emerald-500" /> 5-year warranty
                </span>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleAddToCart}
                  className="flex flex-1 min-w-[180px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary py-4 font-bold text-white shadow-xl shadow-brand-primary/30 transition-shadow"
                >
                  <ShoppingBag className="size-4" />
                  Add to Cart
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => toggleFavorite(product.id)}
                  aria-label={isFav ? "Remove from wishlist" : "Add to wishlist"}
                  className="grid size-14 place-items-center rounded-full border border-slate-200/80 bg-white/80 shadow-md backdrop-blur-sm transition-colors hover:border-brand-secondary/50"
                >
                  <Heart
                    className={`size-5 transition-colors duration-200 ${
                      isFav ? "fill-brand-secondary text-brand-secondary" : "text-slate-400"
                    }`}
                  />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleShare}
                  aria-label="Share product"
                  className="grid size-14 place-items-center rounded-full border border-slate-200/80 bg-white/80 shadow-md backdrop-blur-sm transition-colors hover:border-brand-primary/50"
                >
                  <Share2 className="size-5 text-slate-400" />
                </motion.button>
              </motion.div>
            </div>
          </div>

          {/* Scroll cue */}
          <motion.div
            animate={{ y: [0, 9, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-400"
          >
            <span className="text-[10px] font-bold uppercase tracking-widest">Explore</span>
            <ChevronDown className="size-4" />
          </motion.div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            SECTION 2 — STORY
        ══════════════════════════════════════════════════════════════════ */}
        <section className="mx-auto max-w-5xl px-6 py-28">
          <div className="grid grid-cols-1 gap-14 md:grid-cols-2 md:items-center">
            <Reveal direction="left">
              <SectionLabel>The Story</SectionLabel>
              <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight">
                Built with intention.{" "}
                <em className="not-italic text-brand-primary">Designed to last.</em>
              </h2>
            </Reveal>
            <Reveal direction="right" delay={0.12}>
              <p className="text-lg leading-relaxed text-slate-600">{product.description}</p>
              <p className="mt-5 text-base leading-relaxed text-slate-400">
                Every detail of the {product.name} has been considered. From material selection to
                the final finish, {product.brand} obsesses over the things most brands overlook.
                This is what quiet luxury looks like.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            SECTION 3 — FEATURE HIGHLIGHTS
        ══════════════════════════════════════════════════════════════════ */}
        <section className="bg-gradient-to-br from-slate-50/80 to-brand-ivory py-28">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="mb-16 text-center">
              <SectionLabel>Features</SectionLabel>
              <h2 className="mt-4 text-4xl font-extrabold tracking-tight">What sets it apart</h2>
            </Reveal>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {features.map((f, i) => (
                <Reveal key={f.title} delay={i * 0.12}>
                  <div className="glass group h-full rounded-[28px] p-8 transition-all duration-300 hover:shadow-xl hover:shadow-brand-primary/10">
                    <div className="mb-6 grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10 transition-transform duration-300 group-hover:scale-110">
                      <f.Icon className="size-5 text-brand-primary" />
                    </div>
                    <h3 className="text-lg font-bold tracking-tight text-slate-900">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            SECTION 4 — GALLERY
        ══════════════════════════════════════════════════════════════════ */}
        <section className="py-28">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="mb-16 text-center">
              <SectionLabel>Gallery</SectionLabel>
              <h2 className="mt-4 text-4xl font-extrabold tracking-tight">
                Every angle, perfected
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {/* Wide hero shot */}
              <Reveal className="sm:col-span-2 lg:col-span-2">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[32px] shadow-xl">
                  <img
                    src={product.image}
                    alt={`${product.name} — full view`}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent" />
                  <span className="absolute bottom-5 left-5 rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-slate-800 backdrop-blur-md">
                    Full View
                  </span>
                </div>
              </Reveal>

              {/* Tall detail shot */}
              <Reveal delay={0.1}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] shadow-xl">
                  <img
                    src={product.image}
                    alt={`${product.name} — detail`}
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                    style={{ filter: "saturate(1.15) contrast(1.04)" }}
                    loading="lazy"
                  />
                  <span className="absolute bottom-5 left-5 rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-slate-800 backdrop-blur-md">
                    Detail
                  </span>
                </div>
              </Reveal>

              {/* Coloured backdrop close-up */}
              <Reveal delay={0.08}>
                <div className="relative aspect-square overflow-hidden rounded-[32px] bg-gradient-to-br from-brand-lavender/50 to-brand-coral/30 shadow-xl">
                  <img
                    src={product.image}
                    alt={`${product.name} — studio`}
                    className="h-full w-full scale-110 object-cover mix-blend-multiply transition-transform duration-700 hover:scale-125"
                    loading="lazy"
                  />
                  <span className="absolute bottom-5 left-5 rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-slate-800 backdrop-blur-md">
                    Studio
                  </span>
                </div>
              </Reveal>

              {/* Ultra-wide brand banner */}
              <Reveal delay={0.12} className="sm:col-span-2">
                <div className="relative aspect-[21/9] overflow-hidden rounded-[32px] shadow-xl">
                  <img
                    src={product.image}
                    alt={`${product.name} — lifestyle`}
                    className="h-full w-full object-cover object-bottom transition-transform duration-700 hover:scale-105"
                    style={{ filter: "brightness(0.9)" }}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-900/40 to-transparent" />
                  <div className="absolute left-8 top-1/2 -translate-y-1/2">
                    <p className="text-2xl font-extrabold text-white drop-shadow-lg">{product.brand}</p>
                    <p className="text-sm font-medium text-white/70">{product.category}</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            SECTION 5 — SPECIFICATIONS
        ══════════════════════════════════════════════════════════════════ */}
        <section className="bg-gradient-to-br from-brand-ivory to-slate-50/80 py-28">
          <div className="mx-auto max-w-5xl px-6">
            <Reveal className="mb-16 text-center">
              <SectionLabel>Specifications</SectionLabel>
              <h2 className="mt-4 text-4xl font-extrabold tracking-tight">The details</h2>
            </Reveal>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {(
                [
                  { Icon: Tag, label: "Category", value: product.category },
                  { Icon: Award, label: "Brand", value: product.brand },
                  { Icon: Package, label: "SKU", value: product.id },
                  { Icon: Star, label: "Rating", value: `${product.rating} / 5.0` },
                  { Icon: ShoppingBag, label: "Stock", value: `${product.stock} units` },
                  { Icon: Truck, label: "Shipping", value: "Free over $150" },
                  { Icon: ShieldCheck, label: "Warranty", value: "5 Years" },
                  { Icon: Zap, label: "Price", value: `$${product.price}` },
                ] as const
              ).map((spec, i) => (
                <Reveal key={spec.label} delay={i * 0.05}>
                  <div className="glass group flex h-full flex-col gap-3 rounded-2xl p-5 transition-all hover:shadow-lg">
                    <spec.Icon className="size-4 text-brand-primary" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                        {spec.label}
                      </p>
                      <p className="mt-1 truncate text-sm font-bold text-slate-800">{spec.value}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            SECTION 6 — WHY YOU'LL LOVE IT
        ══════════════════════════════════════════════════════════════════ */}
        <section className="py-28">
          <div className="mx-auto max-w-5xl px-6">
            <Reveal className="mb-16 text-center">
              <SectionLabel>Why You'll Love It</SectionLabel>
              <h2 className="mt-4 text-4xl font-extrabold tracking-tight">
                More than a product.{" "}
                <em className="not-italic text-brand-primary">An experience.</em>
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {(
                [
                  {
                    Icon: Sparkles,
                    title: "Exceptional Quality",
                    desc: "Materials sourced from the world's finest suppliers. Every surface is inspected before it reaches you.",
                  },
                  {
                    Icon: Globe,
                    title: "Worldwide Shipping",
                    desc: "We ship to 60+ countries with real-time tracking and premium packaging on every order.",
                  },
                  {
                    Icon: ShieldCheck,
                    title: "Zero-Risk Purchase",
                    desc: "30-day returns, 5-year warranty, and dedicated support — we stand behind everything we sell.",
                  },
                  {
                    Icon: Award,
                    title: "Award-Winning Design",
                    desc: `${product.brand} has been recognised internationally for excellence in design and material innovation.`,
                  },
                ] as const
              ).map((b, i) => (
                <Reveal key={b.title} delay={i * 0.1} direction={i % 2 === 0 ? "left" : "right"}>
                  <div className="flex gap-5 rounded-[28px] border border-slate-100 bg-white/60 p-6 backdrop-blur-sm transition-shadow hover:shadow-xl hover:shadow-brand-primary/8">
                    <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10">
                      <b.Icon className="size-5 text-brand-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{b.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{b.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            SECTION 7 — REVIEWS
        ══════════════════════════════════════════════════════════════════ */}
        <section className="bg-gradient-to-br from-slate-50/80 to-brand-ivory py-28">
          <div className="mx-auto max-w-5xl px-6">
            <Reveal className="mb-16 text-center">
              <SectionLabel>Reviews</SectionLabel>
              <h2 className="mt-4 text-4xl font-extrabold tracking-tight">Loved by thousands</h2>
              <div className="mt-4 flex items-center justify-center gap-2">
                <Stars rating={product.rating} size="md" />
                <span className="text-sm font-semibold text-slate-500">
                  {product.rating.toFixed(1)} out of 5
                </span>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {reviews.map((r, i) => (
                <Reveal key={r.name} delay={i * 0.1}>
                  <div className="glass flex h-full flex-col rounded-[28px] p-6">
                    <div className="flex items-center gap-3">
                      <img
                        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(r.name)}&background=random&size=40&bold=true`}
                        alt={r.name}
                        className="size-10 rounded-full object-cover ring-2 ring-white/80 shadow"
                      />
                      <div>
                        <p className="text-sm font-bold text-slate-800">{r.name}</p>
                        <Stars rating={r.rating} />
                      </div>
                    </div>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
                      &ldquo;{r.text}&rdquo;
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-[11px] text-slate-400">
                      <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
                        <Check className="size-3" /> Verified
                      </span>
                      <span>{r.helpful} found helpful</span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            SECTION 8 — RELATED PRODUCTS
        ══════════════════════════════════════════════════════════════════ */}
        {related.length > 0 && (
          <section className="py-28">
            <div className="mx-auto max-w-6xl px-6">
              <Reveal className="mb-12">
                <SectionLabel>More from {product.category}</SectionLabel>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight">
                  You might also like
                </h2>
              </Reveal>
              <div className="no-scrollbar -mx-6 flex gap-5 overflow-x-auto px-6 pb-4">
                {related.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -6 }}
                    className="glass group w-60 flex-shrink-0 overflow-hidden rounded-3xl p-3 transition-shadow hover:shadow-xl hover:shadow-brand-primary/10"
                  >
                    <div className="relative aspect-square overflow-hidden rounded-2xl bg-slate-100">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-3">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-brand-primary">
                        {p.category}
                      </span>
                      <h4 className="mt-1 line-clamp-1 text-sm font-bold text-slate-800">{p.name}</h4>
                      <div className="mt-2.5 flex items-center justify-between">
                        <span className="font-bold text-slate-900">${p.price}</span>
                        <motion.button
                          whileTap={{ scale: 0.88 }}
                          onClick={() => {
                            addToCart(p.id);
                            toast.success(`${p.name} added to cart`);
                          }}
                          aria-label={`Add ${p.name} to cart`}
                          className="grid size-8 place-items-center rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary text-white shadow-md"
                        >
                          <ShoppingBag className="size-3.5" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ══════════════════════════════════════════════════════════════════
            SECTION 9 — FAQ
        ══════════════════════════════════════════════════════════════════ */}
        <section className="bg-gradient-to-br from-brand-ivory to-slate-50/80 py-28">
          <div className="mx-auto max-w-3xl px-6">
            <Reveal className="mb-12 text-center">
              <SectionLabel>FAQ</SectionLabel>
              <h2 className="mt-4 text-4xl font-extrabold tracking-tight">Common questions</h2>
            </Reveal>
            <Reveal>
              <div className="glass rounded-[28px] px-8 py-2">
                {faqs.map((faq) => (
                  <FAQItem key={faq.q} q={faq.q} a={faq.a} />
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            SECTION 10 — FINAL CTA
        ══════════════════════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden py-36">
          {/* Gradient wash */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/8 via-brand-lavender/20 to-brand-secondary/10" />
          <div className="pointer-events-none absolute -left-52 top-0 size-[600px] rounded-full bg-brand-primary/15 blur-[120px]" />
          <div className="pointer-events-none absolute -right-52 bottom-0 size-[600px] rounded-full bg-brand-secondary/15 blur-[120px]" />

          <div className="relative z-10 mx-auto max-w-5xl px-6">
            <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
              {/* Copy */}
              <Reveal direction="left">
                <SectionLabel>{product.brand}</SectionLabel>
                <h2 className="mt-5 text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl">
                  This is the one<br />
                  you&apos;ve been<br />
                  <span className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">
                    waiting for.
                  </span>
                </h2>

                <div className="mt-8 flex items-baseline gap-3">
                  <span className="text-4xl font-extrabold text-slate-900">${product.price}</span>
                  {originalPrice && (
                    <span className="text-xl text-slate-400 line-through">${originalPrice}</span>
                  )}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <motion.button
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleAddToCart}
                    className="flex flex-1 min-w-[180px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary py-4 font-bold text-white shadow-2xl shadow-brand-primary/30"
                  >
                    <ShoppingBag className="size-4" />
                    Add to Cart
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => toggleFavorite(product.id)}
                    aria-label="Wishlist"
                    className="grid size-14 place-items-center rounded-full border border-slate-200 bg-white/80 shadow-md backdrop-blur-sm"
                  >
                    <Heart
                      className={`size-5 transition-colors ${
                        isFav ? "fill-brand-secondary text-brand-secondary" : "text-slate-400"
                      }`}
                    />
                  </motion.button>
                </div>

                <p className="mt-5 text-xs text-slate-400">
                  Free shipping · 30-day returns · 5-year warranty
                </p>
              </Reveal>

              {/* Final image */}
              <Reveal direction="right" delay={0.1}>
                <motion.div
                  animate={{ y: [0, -14, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative"
                >
                  <div className="absolute inset-0 scale-90 rounded-[44px] bg-gradient-to-br from-brand-primary/25 to-brand-secondary/25 blur-3xl" />
                  <div className="relative aspect-square overflow-hidden rounded-[44px] shadow-2xl shadow-brand-primary/20 ring-1 ring-white/60">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-slate-900/10" />
                  </div>
                </motion.div>
              </Reveal>
            </div>
          </div>
        </section>

      </motion.div>
    </>
  );
}
