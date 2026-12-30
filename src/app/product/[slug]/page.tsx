import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { INITIAL_PRODUCTS, getProductBySlug } from "@/data/products";
import { ProductDetailClient } from "@/components/commerce/ProductDetailClient";

export function generateStaticParams() {
  return INITIAL_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product not found — Ember & Drift" };
  }
  return {
    title: `${product.name} — Ember & Drift`,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const pairedProducts = product.pairingSlugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <ProductDetailClient
      initialProduct={product}
      pairedProducts={pairedProducts}
    />
  );
}
