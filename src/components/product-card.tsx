import { Link } from "@tanstack/react-router";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { discountPercent, inr, type Product } from "@/lib/catalog";

const badgeLabel: Record<string, string> = {
  featured: "Featured",
  trending: "Trending",
  new: "New arrival",
  flash: "Flash sale",
};

export function ProductCard({ product, layout = "grid" }: { product: Product; layout?: "grid" | "list" }) {
  const off = discountPercent(product);

  if (layout === "list") {
    return (
      <article className="group flex gap-5 rounded-2xl border border-border bg-card p-4 shadow-soft transition-smooth hover:-translate-y-0.5 hover:shadow-elevated">
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          className="relative h-36 w-36 shrink-0 overflow-hidden rounded-xl bg-muted"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-smooth group-hover:scale-105"
          />
        </Link>
        <div className="flex min-w-0 flex-1 flex-col">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">{product.brand}</p>
          <Link to="/product/$slug" params={{ slug: product.slug }} className="mt-1 font-semibold hover:text-primary">
            {product.name}
          </Link>
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
          <div className="mt-auto flex flex-wrap items-center gap-3 pt-3">
            <span className="text-lg font-semibold">{inr(product.price)}</span>
            <span className="text-sm text-muted-foreground line-through">{inr(product.mrp)}</span>
            <span className="text-sm font-medium text-success">{off}% off</span>
            <Rating value={product.rating} count={product.reviews} />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-smooth hover:-translate-y-1 hover:shadow-elevated">
      <Link
        to="/product/$slug"
        params={{ slug: product.slug }}
        className="relative block aspect-4/3 overflow-hidden bg-muted"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-smooth group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-gradient-primary px-3 py-1 text-[11px] font-semibold tracking-wide text-primary-foreground">
            {badgeLabel[product.badge]}
          </span>
        )}
        {off > 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold text-accent-foreground">
            -{off}%
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">{product.brand}</p>
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          className="mt-1 line-clamp-2 font-semibold leading-snug transition-smooth hover:text-primary"
        >
          {product.name}
        </Link>
        <div className="mt-2">
          <Rating value={product.rating} count={product.reviews} />
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-lg font-semibold">{inr(product.price)}</span>
          <span className="text-sm text-muted-foreground line-through">{inr(product.mrp)}</span>
        </div>
        <p className={`mt-1 text-xs ${product.stock > 10 ? "text-success" : "text-destructive"}`}>
          {product.stock > 10 ? "In stock" : `Only ${product.stock} left`}
        </p>
        <div className="mt-4 flex gap-2">
          <Button variant="hero" size="sm" className="flex-1">
            <ShoppingCart className="size-4" /> Add to cart
          </Button>
          <Button variant="outline" size="icon" aria-label="Add to wishlist">
            <Heart className="size-4" />
          </Button>
        </div>
      </div>
    </article>
  );
}

export function Rating({ value, count }: { value: number; count?: number }) {
  return (
    <div className="flex items-center gap-1.5 text-sm">
      <span className="inline-flex items-center gap-1 rounded-md bg-success px-1.5 py-0.5 text-xs font-semibold text-success-foreground">
        {value.toFixed(1)} <Star className="size-3 fill-current" />
      </span>
      {count !== undefined && <span className="text-muted-foreground">({count.toLocaleString("en-IN")})</span>}
    </div>
  );
}
