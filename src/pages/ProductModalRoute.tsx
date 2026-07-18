import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useStore } from "../store/useStore";
import { useCloseProduct } from "../hooks/useProductNavigation";
import { ProductShowcase } from "../components/ProductShowcase";
import { PageTransition } from "../components/PageTransition";
import { AlertCircle, ArrowLeft } from "lucide-react";
import Shop from "./Shop";

interface Props {
  isStandalone?: boolean;
}

export default function ProductModalRoute({ isStandalone = false }: Props) {
  const { slug } = useParams<{ slug: string }>();
  const getProductBySlug = useStore((s) => s.getProductBySlug);
  const addRecentlyViewed = useStore((s) => s.addRecentlyViewed);
  const close = useCloseProduct();

  const product = slug ? getProductBySlug(slug) : undefined;

  // Add to recently viewed if the product exists
  useEffect(() => {
    if (product) {
      addRecentlyViewed(product.id);
    }
  }, [product, addRecentlyViewed]);

  if (!product) {
    return (
      <PageTransition className="flex min-h-screen flex-col items-center justify-center px-6 py-32 text-center bg-brand-bg relative z-[100]">
        <div className="glass max-w-md rounded-[32px] p-8 sm:p-12 shadow-2xl">
          <div className="mx-auto mb-6 grid size-16 place-items-center rounded-2xl bg-rose-50 text-rose-500 shadow-lg shadow-rose-500/10">
            <AlertCircle className="size-8" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Product Not Found</h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            This piece may have been deleted, or the URL contains an invalid slug: <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">"{slug}"</code>.
          </p>
          <div className="mt-8">
            <Link
              to="/shop"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary py-3 px-6 font-bold text-white shadow-xl shadow-brand-primary/20 hover:scale-102 transition-transform"
            >
              <ArrowLeft className="size-4" /> Go to Shop
            </Link>
          </div>
        </div>
      </PageTransition>
    );
  }

  if (isStandalone) {
    return (
      <>
        {/* Render Shop in the background for direct links/refreshes */}
        <Shop />
        <ProductShowcase product={product} onClose={close} />
      </>
    );
  }

  return <ProductShowcase product={product} onClose={close} />;
}
