import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Truck, ShieldCheck, RotateCcw, Headphones, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { categories, products } from "@/lib/catalog";
import heroImage from "@/assets/hero-shopsphere.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ShopSphere — Premium Online Shopping for Tech, Fashion & Home" },
      {
        name: "description",
        content:
          "Shop electronics, fashion, home, books, sports and beauty on ShopSphere. Curated brands, honest pricing and fast delivery across India.",
      },
      { property: "og:title", content: "ShopSphere — Premium Online Shopping" },
      {
        property: "og:description",
        content: "Curated electronics, fashion, home and beauty with fast delivery across India.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const perks = [
  { icon: Truck, title: "Free delivery", text: "On every order above ₹999" },
  { icon: RotateCcw, title: "7-day returns", text: "No-questions replacements" },
  { icon: ShieldCheck, title: "Secure checkout", text: "256-bit encrypted payments" },
  { icon: Headphones, title: "Real support", text: "Humans, 9am to 9pm IST" },
];

const testimonials = [
  {
    name: "Ananya Rao",
    city: "Bengaluru",
    text: "The Halo headphones arrived in 36 hours and the packaging was better than the store I usually buy from.",
  },
  {
    name: "Devan Mehta",
    city: "Pune",
    text: "Prices actually hold up against the big marketplaces, and the product pages tell you what you need without fluff.",
  },
  {
    name: "Sarah Iyer",
    city: "Kochi",
    text: "Returned a jacket for a size swap and the replacement shipped the same day. That's the whole reason I keep coming back.",
  },
];

function Home() {
  const featured = products.filter((p) => p.badge === "featured").slice(0, 4);
  const trending = products.filter((p) => p.badge === "trending").slice(0, 4);
  const latest = [...products]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 4);
  const flash = products.filter((p) => p.badge === "flash");

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10 bg-gradient-primary opacity-[0.07]" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 lg:grid-cols-2 lg:py-24">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="size-1.5 rounded-full bg-success" /> Monsoon edit — up to 45% off
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
              Everything you want, <span className="text-gradient">without the noise.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Eight categories, a few hundred products, each one picked for a reason. No endless
              scrolling through knock-offs.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="hero" size="xl">
                <Link to="/products">
                  Start shopping <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl">
                <Link to="/category/$slug" params={{ slug: "electronics" }}>
                  Browse electronics
                </Link>
              </Button>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-6">
              {[
                ["24k+", "Happy customers"],
                ["4.6★", "Average rating"],
                ["48h", "Metro delivery"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="text-2xl font-bold">{value}</dt>
                  <dd className="text-xs text-muted-foreground">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <img
              src={heroImage}
              alt="A curated flat-lay of ShopSphere products including headphones, sneakers and skincare"
              className="w-full rounded-3xl border border-border object-cover shadow-elevated"
            />
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map((p) => (
            <div key={p.title} className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-muted text-primary">
                <p.icon className="size-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">{p.title}</p>
                <p className="text-xs text-muted-foreground">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <Section title="Popular categories" subtitle="Jump straight to the aisle you came for.">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to="/category/$slug"
              params={{ slug: c.slug }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-smooth hover:-translate-y-1 hover:shadow-elevated"
            >
              <div className="aspect-4/3 overflow-hidden bg-muted">
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-smooth group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <p className="font-semibold">{c.name}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{c.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Featured products" subtitle="Hand-picked by our buying team." link>
        <Grid items={featured} />
      </Section>

      {/* Flash sale */}
      <section className="mx-auto max-w-7xl px-4 py-6">
        <div className="rounded-3xl bg-gradient-primary p-8 text-primary-foreground shadow-elevated sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest opacity-80">
                Flash sale · ends tonight
              </p>
              <h2 className="mt-2 text-3xl font-bold">Three deals, limited stock</h2>
            </div>
            <Button asChild variant="accent" size="lg">
              <Link to="/products">See all deals</Link>
            </Button>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {flash.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <Section title="Trending now" subtitle="What everyone else is adding to cart." link>
        <Grid items={trending} />
      </Section>

      <Section title="Latest arrivals" subtitle="Fresh in this month." link>
        <Grid items={latest} />
      </Section>

      {/* Testimonials */}
      <Section title="What shoppers say" subtitle="Reviews from verified ShopSphere orders.">
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-2xl border border-border bg-card p-6 shadow-soft transition-smooth hover:-translate-y-1 hover:shadow-elevated"
            >
              <Quote className="size-6 text-primary" />
              <blockquote className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {t.text}
              </blockquote>
              <figcaption className="mt-5 text-sm font-semibold">
                {t.name}
                <span className="ml-2 font-normal text-muted-foreground">{t.city}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </div>
  );
}

function Section({
  title,
  subtitle,
  link,
  children,
}: {
  title: string;
  subtitle: string;
  link?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        </div>
        {link && (
          <Button asChild variant="ghost">
            <Link to="/products">
              View all <ArrowRight className="size-4" />
            </Link>
          </Button>
        )}
      </div>
      {children}
    </section>
  );
}

function Grid({ items }: { items: typeof products }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </div>
  );
}
