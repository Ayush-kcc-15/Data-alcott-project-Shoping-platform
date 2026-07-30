import { useState } from "react";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { Heart, ShoppingCart, Truck, ShieldCheck, RotateCcw, Home as HomeIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProductCard, Rating } from "@/components/product-card";
import { discountPercent, getProduct, inr, products } from "@/lib/catalog";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Product not found | ShopSphere" }, { name: "robots", content: "noindex" }],
      };
    }
    const { product } = loaderData;
    const title = `${product.name} — ${inr(product.price)} | ShopSphere`;
    const description = product.description.slice(0, 155);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: ProductNotFound,
});

const reviews = [
  { name: "Rhea K.", rating: 5, text: "Exactly as described and the finish feels a tier above the price." },
  { name: "Imran S.", rating: 4, text: "Great buy overall. Shipping took a day longer than the estimate." },
  { name: "Vikram N.", rating: 5, text: "Second one I've bought. The first is still going strong two years on." },
];

function ProductPage() {
  const { product } = Route.useLoaderData();
  const [zoom, setZoom] = useState(false);
  const off = discountPercent(product);
  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <Link to="/" className="inline-flex items-center gap-1 hover:text-foreground">
          <HomeIcon className="size-3.5" /> Home
        </Link>
        <span>/</span>
        <Link to="/category/$slug" params={{ slug: product.category }} className="capitalize hover:text-foreground">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div>
          <div
            className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft"
            onMouseEnter={() => setZoom(true)}
            onMouseLeave={() => setZoom(false)}
          >
            <img
              src={product.image}
              alt={product.name}
              className={`aspect-square w-full object-cover transition-smooth ${zoom ? "scale-110" : ""}`}
            />
          </div>
          <div className="mt-4 grid grid-cols-4 gap-3">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="overflow-hidden rounded-xl border border-border bg-card">
                <img
                  src={product.image}
                  alt={`${product.name} view ${i + 1}`}
                  loading="lazy"
                  className="aspect-square w-full object-cover opacity-90 transition-smooth hover:opacity-100"
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">{product.brand}</p>
          <h1 className="mt-1 text-3xl font-bold sm:text-4xl">{product.name}</h1>
          <div className="mt-3 flex items-center gap-3">
            <Rating value={product.rating} count={product.reviews} />
            <span className="text-sm text-muted-foreground">SKU {product.sku}</span>
          </div>

          <div className="mt-6 flex flex-wrap items-baseline gap-3">
            <span className="text-4xl font-bold">{inr(product.price)}</span>
            <span className="text-lg text-muted-foreground line-through">{inr(product.mrp)}</span>
            <span className="rounded-full bg-success px-2.5 py-1 text-sm font-semibold text-success-foreground">
              {off}% off
            </span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">Inclusive of all taxes</p>

          <p className={`mt-5 text-sm font-medium ${product.stock > 10 ? "text-success" : "text-destructive"}`}>
            {product.stock > 10 ? "In stock — ships today" : `Hurry, only ${product.stock} left in stock`}
          </p>

          <p className="mt-5 leading-relaxed text-muted-foreground">{product.description}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="hero" size="xl" className="flex-1 min-w-40">
              <ShoppingCart className="size-4" /> Add to cart
            </Button>
            <Button variant="accent" size="xl" className="flex-1 min-w-40">
              Buy now
            </Button>
            <Button variant="outline" size="xl" aria-label="Add to wishlist">
              <Heart className="size-4" />
            </Button>
          </div>

          <div className="mt-8 grid gap-4 rounded-2xl border border-border bg-card p-5 sm:grid-cols-3">
            {[
              { icon: Truck, label: "Free delivery", text: "2-4 business days" },
              { icon: RotateCcw, label: "7-day returns", text: "Easy replacement" },
              { icon: ShieldCheck, label: "1-year warranty", text: "Brand-backed" },
            ].map((f) => (
              <div key={f.label} className="flex items-start gap-3">
                <f.icon className="mt-0.5 size-5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-semibold">{f.label}</p>
                  <p className="text-xs text-muted-foreground">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Tabs defaultValue="specs" className="mt-16">
        <TabsList>
          <TabsTrigger value="specs">Specifications</TabsTrigger>
          <TabsTrigger value="reviews">Reviews ({reviews.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="specs" className="mt-5">
          <dl className="overflow-hidden rounded-2xl border border-border bg-card">
            {product.specs.map((s: { label: string; value: string }, i: number) => (
              <div
                key={s.label}
                className={`grid grid-cols-3 gap-4 px-5 py-3 text-sm ${i % 2 ? "bg-muted/40" : ""}`}
              >
                <dt className="text-muted-foreground">{s.label}</dt>
                <dd className="col-span-2 capitalize">{s.value}</dd>
              </div>
            ))}
          </dl>
        </TabsContent>
        <TabsContent value="reviews" className="mt-5 space-y-4">
          {reviews.map((r) => (
            <div key={r.name} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <span className="font-semibold">{r.name}</span>
                <Rating value={r.rating} />
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{r.text}</p>
            </div>
          ))}
        </TabsContent>
      </Tabs>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold">Related products</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function ProductNotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">We couldn't find that product</h1>
      <p className="mt-2 text-muted-foreground">It may have sold out or been renamed.</p>
      <Button asChild variant="hero" className="mt-6">
        <Link to="/products">Browse all products</Link>
      </Button>
    </div>
  );
}
