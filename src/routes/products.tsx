import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LayoutGrid, List, SlidersHorizontal, Search, Home as HomeIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProductCard } from "@/components/product-card";
import { brands, categories, inr, products } from "@/lib/catalog";

type Search = { q?: string };

export const Route = createFileRoute("/products")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    q: typeof search.q === "string" && search.q ? search.q : undefined,
  }),
  head: () => ({
    meta: [
      { title: "All Products — Filter, Sort & Compare | ShopSphere" },
      {
        name: "description",
        content:
          "Browse the full ShopSphere catalog with price, brand, category and rating filters, plus grid or list layouts and instant sorting.",
      },
      { property: "og:title", content: "All Products | ShopSphere" },
      {
        property: "og:description",
        content: "Filter by price, brand, category and rating across the full ShopSphere catalog.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});

const PAGE_SIZE = 8;
const MAX_PRICE = 50000;

function ProductsPage() {
  const { q } = Route.useSearch();
  return <Catalog initialQuery={q ?? ""} />;
}

export function Catalog({
  initialQuery = "",
  lockedCategory,
  heading,
  subheading,
}: {
  initialQuery?: string;
  lockedCategory?: string;
  heading?: string;
  subheading?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [sort, setSort] = useState("popularity");
  const [price, setPrice] = useState(MAX_PRICE);
  const [minRating, setMinRating] = useState(0);
  const [pickedCats, setPickedCats] = useState<string[]>([]);
  const [pickedBrands, setPickedBrands] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const toggle = (list: string[], set: (v: string[]) => void, value: string) => {
    set(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
    setPage(1);
  };

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    let list = products.filter((p) => {
      if (lockedCategory && p.category !== lockedCategory) return false;
      if (pickedCats.length && !pickedCats.includes(p.category)) return false;
      if (pickedBrands.length && !pickedBrands.includes(p.brand)) return false;
      if (p.price > price) return false;
      if (p.rating < minRating) return false;
      if (term) {
        const hay = `${p.name} ${p.brand} ${p.category} ${p.description}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });

    list = [...list].sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "newest") return b.createdAt.localeCompare(a.createdAt);
      return b.popularity - a.popularity;
    });

    return list;
  }, [query, lockedCategory, pickedCats, pickedBrands, price, minRating, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const suggestions =
    query.trim().length > 1
      ? products
          .filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()))
          .slice(0, 5)
      : [];

  const reset = () => {
    setPickedCats([]);
    setPickedBrands([]);
    setPrice(MAX_PRICE);
    setMinRating(0);
    setQuery("");
    setPage(1);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link to="/" className="inline-flex items-center gap-1 hover:text-foreground">
          <HomeIcon className="size-3.5" /> Home
        </Link>
        <span>/</span>
        <span className="text-foreground">{heading ?? "All products"}</span>
      </nav>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold sm:text-4xl">{heading ?? "All products"}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {subheading ?? "Every item in the ShopSphere catalog, filterable down to the detail."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select
            value={sort}
            onValueChange={(v) => {
              setSort(v);
              setPage(1);
            }}
          >
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popularity">Popularity</SelectItem>
              <SelectItem value="newest">Newest first</SelectItem>
              <SelectItem value="price-asc">Price: low to high</SelectItem>
              <SelectItem value="price-desc">Price: high to low</SelectItem>
            </SelectContent>
          </Select>
          <div className="hidden rounded-lg border border-border p-0.5 sm:flex">
            <Button
              variant={layout === "grid" ? "soft" : "ghost"}
              size="icon"
              aria-label="Grid layout"
              onClick={() => setLayout("grid")}
            >
              <LayoutGrid className="size-4" />
            </Button>
            <Button
              variant={layout === "list" ? "soft" : "ghost"}
              size="icon"
              aria-label="List layout"
              onClick={() => setLayout("list")}
            >
              <List className="size-4" />
            </Button>
          </div>
          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            aria-label="Toggle filters"
            onClick={() => setFiltersOpen((v) => !v)}
          >
            <SlidersHorizontal className="size-4" />
          </Button>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className={`${filtersOpen ? "block" : "hidden"} lg:block`}>
          <div className="space-y-6 rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-widest">Search</h2>
              <div className="relative mt-3">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Live search…"
                  className="pl-9"
                  aria-label="Search catalog"
                />
                {suggestions.length > 0 && (
                  <ul className="absolute z-20 mt-1 w-full overflow-hidden rounded-lg border border-border bg-popover shadow-soft">
                    {suggestions.map((s) => (
                      <li key={s.slug}>
                        <Link
                          to="/product/$slug"
                          params={{ slug: s.slug }}
                          className="block px-3 py-2 text-sm hover:bg-muted"
                        >
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <FilterBlock title={`Max price · ${inr(price)}`}>
              <Slider
                value={[price]}
                min={500}
                max={MAX_PRICE}
                step={500}
                onValueChange={([v]) => {
                  setPrice(v);
                  setPage(1);
                }}
              />
            </FilterBlock>

            {!lockedCategory && (
              <FilterBlock title="Category">
                <div className="space-y-2">
                  {categories.map((c) => (
                    <Row
                      key={c.slug}
                      id={`cat-${c.slug}`}
                      label={c.name}
                      checked={pickedCats.includes(c.slug)}
                      onChange={() => toggle(pickedCats, setPickedCats, c.slug)}
                    />
                  ))}
                </div>
              </FilterBlock>
            )}

            <FilterBlock title="Brand">
              <div className="space-y-2">
                {brands.map((b) => (
                  <Row
                    key={b}
                    id={`brand-${b}`}
                    label={b}
                    checked={pickedBrands.includes(b)}
                    onChange={() => toggle(pickedBrands, setPickedBrands, b)}
                  />
                ))}
              </div>
            </FilterBlock>

            <FilterBlock title="Rating">
              <div className="flex flex-wrap gap-2">
                {[0, 4, 4.5].map((r) => (
                  <Button
                    key={r}
                    size="sm"
                    variant={minRating === r ? "hero" : "outline"}
                    onClick={() => {
                      setMinRating(r);
                      setPage(1);
                    }}
                  >
                    {r === 0 ? "Any" : `${r}★ & up`}
                  </Button>
                ))}
              </div>
            </FilterBlock>

            <Button variant="soft" className="w-full" onClick={reset}>
              Clear all filters
            </Button>
          </div>
        </aside>

        <div>
          <p className="mb-4 text-sm text-muted-foreground">
            Showing {visible.length} of {filtered.length} products
          </p>

          {visible.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-16 text-center">
              <p className="font-semibold">Nothing matches those filters</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Try widening the price range or clearing a brand.
              </p>
              <Button variant="hero" className="mt-5" onClick={reset}>
                Reset filters
              </Button>
            </div>
          ) : layout === "grid" ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {visible.map((p) => (
                <ProductCard key={p.slug} product={p} layout="list" />
              ))}
            </div>
          )}

          {pages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={current === 1}
                onClick={() => setPage(current - 1)}
              >
                Previous
              </Button>
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <Button
                  key={n}
                  size="sm"
                  variant={n === current ? "hero" : "outline"}
                  onClick={() => setPage(n)}
                >
                  {n}
                </Button>
              ))}
              <Button
                variant="outline"
                size="sm"
                disabled={current === pages}
                onClick={() => setPage(current + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-semibold uppercase tracking-widest">{title}</h2>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function Row({
  id,
  label,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-center gap-2 text-sm">
      <Checkbox id={id} checked={checked} onCheckedChange={onChange} />
      {label}
    </label>
  );
}
