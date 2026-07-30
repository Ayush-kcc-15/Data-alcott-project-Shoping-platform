import { Link } from "@tanstack/react-router";
import { Sparkles, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { categories } from "@/lib/catalog";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <span className="grid size-9 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
                <Sparkles className="size-5" />
              </span>
              <span className="text-lg font-bold">
                Shop<span className="text-gradient">Sphere</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              A curated marketplace for electronics, fashion, home and everything in between —
              shipped fast across India.
            </p>
            <div className="mt-5 flex gap-2">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="grid size-9 place-items-center rounded-lg border border-border text-muted-foreground transition-smooth hover:bg-muted hover:text-foreground"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest">Shop</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {categories.slice(0, 6).map((c) => (
                <li key={c.slug}>
                  <Link
                    to="/category/$slug"
                    params={{ slug: c.slug }}
                    className="transition-smooth hover:text-foreground"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest">Help</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {["Shipping & delivery", "Returns & refunds", "Track an order", "FAQs", "Contact us"].map(
                (item) => (
                  <li key={item}>
                    <span className="transition-smooth hover:text-foreground">{item}</span>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest">Newsletter</h3>
            <p className="mt-4 text-sm text-muted-foreground">
              Drops, restocks and flash sales — one email a week, no filler.
            </p>
            <form
              className="mt-4 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <Input type="email" required placeholder="you@email.com" aria-label="Email address" />
              <Button variant="hero" type="submit">
                Join
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} ShopSphere. All rights reserved.</p>
          <p className="flex gap-4">
            <span>Privacy policy</span>
            <span>Terms &amp; conditions</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
