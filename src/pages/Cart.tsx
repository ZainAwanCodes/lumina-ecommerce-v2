import { useStore } from "../store/useStore";
import { Footer } from "../components/Footer";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { PageTransition } from "../components/PageTransition";
import { usePageMeta } from "../hooks/usePageMeta";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import type { CartItem } from "../types/cart";

export default function Cart() {
  const cart = useStore((s) => s.cart);
  const products = useStore((s) => s.products);
  const removeFromCart = useStore((s) => s.removeFromCart);
  const updateCartQuantity = useStore((s) => s.updateCartQuantity);
  const navigate = useNavigate();

  usePageMeta({
    title: "Shopping Bag — Lumina",
    description: "Review objects in your shopping bag and checkout.",
  });

  // Hydrate cart items conforming to the required CartItem data model
  const cartItems: CartItem[] = Object.entries(cart)
    .map(([id, qty]) => {
      const product = products.find((p) => p.id === id);
      if (!product) return null;
      return {
        id: product.id,
        title: product.name,
        image: product.image,
        category: product.category,
        price: product.price,
        quantity: qty,
      };
    })
    .filter((item): item is CartItem => item !== null);

  // Calculations
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  
  const tax = Math.round(subtotal * 0.10); // 10% of subtotal
  const total = subtotal + tax; // subtotal + tax

  const handleCheckout = () => {
    toast.success("Checkout simulation successful! Thank you for your order.");
    // Clear cart
    cartItems.forEach((item) => removeFromCart(item.id));
    navigate("/");
  };

  return (
    <PageTransition>
      <Breadcrumbs items={[{ label: "Shopping Bag" }]} />
      
      <div className="mx-auto max-w-7xl px-6 pb-32">
        <h1 className="mb-8 text-3xl font-extrabold tracking-tight">Shopping Bag</h1>
        
        {cartItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass mx-auto max-w-md rounded-3xl p-12 text-center"
          >
            <div className="mx-auto mb-6 grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20">
              <ShoppingBag className="size-7 text-brand-primary" />
            </div>
            <h3 className="mb-2 text-xl font-bold">Your cart is empty.</h3>
            <p className="mb-8 text-sm text-slate-500">
              Looks like you haven't added any elevated objects to your cart yet.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary py-3 px-8 font-bold text-white shadow-xl shadow-brand-primary/20"
            >
              Continue Shopping <ArrowRight className="size-4" />
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence mode="popLayout">
                {cartItems.map((item) => {
                  // Find the slug of the product to preserve navigation links
                  const slug = products.find((p) => p.id === item.id)?.slug || "";

                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, x: -80 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="glass flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-3xl p-4 sm:p-5"
                    >
                      {/* Product Image */}
                      <Link
                        to={`/product/${slug}`}
                        className="size-20 sm:size-24 shrink-0 overflow-hidden rounded-2xl bg-slate-100"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-108"
                        />
                      </Link>
                      
                      {/* Item details */}
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-brand-primary">
                          {item.category}
                        </span>
                        <h3 className="line-clamp-1 text-base font-bold tracking-tight mt-0.5">
                          <Link to={`/product/${slug}`} className="hover:text-brand-primary transition-colors">
                            {item.title}
                          </Link>
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-slate-500">
                          ${item.price} each
                        </p>
                      </div>

                      {/* Controls, Totals & Removal */}
                      <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-4 sm:gap-6 shrink-0 border-t border-slate-100 sm:border-0 pt-3 sm:pt-0 mt-2 sm:mt-0">
                        {/* Quantity controls */}
                        <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-white/50 p-1">
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            className="grid size-7 place-items-center rounded-full hover:bg-slate-100 text-slate-600 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="size-3.5" />
                          </button>
                          <span className="w-8 text-center text-sm font-bold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            className="grid size-7 place-items-center rounded-full hover:bg-slate-100 text-slate-600 transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="size-3.5" />
                          </button>
                        </div>

                        {/* Total Price */}
                        <div className="text-right min-w-[80px]">
                          <span className="block text-[9px] uppercase font-bold text-slate-400">Total</span>
                          <span className="text-base font-extrabold text-slate-900">
                            ${item.price * item.quantity}
                          </span>
                        </div>
                        
                        {/* Delete item button */}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="grid size-9 place-items-center rounded-full border border-slate-200/50 bg-white/70 text-slate-400 hover:text-rose-500 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Cart Summary Panel */}
            <div className="lg:col-span-1">
              <div className="glass-strong sticky top-28 rounded-[32px] p-6 sm:p-8 shadow-xl">
                <h3 className="text-xl font-bold tracking-tight text-slate-900">Summary</h3>
                <div className="mt-6 space-y-4 text-sm font-medium">
                  <div className="flex justify-between text-slate-500">
                    <span>Subtotal</span>
                    <span className="text-slate-900 font-semibold">${subtotal}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Shipping</span>
                    <span className="text-slate-900 font-semibold">Free</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Tax (10%)</span>
                    <span className="text-slate-900 font-semibold">${tax}</span>
                  </div>

                  <div className="border-t border-slate-200/60 pt-4 flex justify-between text-base font-bold">
                    <span>Total</span>
                    <span className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">
                      ${total}
                    </span>
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                  <button
                    onClick={handleCheckout}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary py-4 font-bold text-white shadow-xl shadow-brand-primary/20 hover:scale-102 transition-transform"
                  >
                    Proceed to Checkout <ArrowRight className="size-4" />
                  </button>
                  <Link
                    to="/shop"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/50 py-3.5 font-bold text-slate-700 hover:bg-slate-100 transition-colors"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <Footer />
    </PageTransition>
  );
}
