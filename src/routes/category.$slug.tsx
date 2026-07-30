import { createFileRoute, notFound } from "@tanstack/react-router";
import { Catalog } from "./products";
import { getCategory, categories } from "@/lib/catalog";

export const Route = createFileRoute("/category/$slug")({
  loader: ({ params }) => {
    const category = getCategory(params.slug);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Category not found | ShopSphere" }, { name: "robots", content: "noindex" }],
      };
    }
    const { category } = loaderData;
    const title = `${category.name} — ${category.tagline} | ShopSphere`;
    const description = `Shop ${category.name.toLowerCase()} on ShopSphere: ${category.tagline.toLowerCase()}, with price, brand and rating filters plus fast delivery.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CategoryPage,
  notFoundComponent: CategoryNotFound,
});

function CategoryPage() {
  const { category } = Route.useLoaderData();
  return (
    <Catalog
      lockedCategory={category.slug}
      heading={category.name}
      subheading={category.tagline}
    />
  );
}

function CategoryNotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">That category doesn't exist</h1>
      <p className="mt-2 text-muted-foreground">
        Try one of these: {categories.map((c) => c.name).join(", ")}.
      </p>
    </div>
  );
}
