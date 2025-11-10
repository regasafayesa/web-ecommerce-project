import { notFound } from "next/navigation";
import Link from "next/link";
import { prismaClient } from "@/lib/prisma";
import { AddToCartButton } from "@/components/AddToCartButton";
import { ProductGallery } from "@/components/ProductGallery";

type PageProps = {
	params: Promise<{ slug: string }>;
};

export default async function ProductPage(props: PageProps) {
	const { slug } = await props.params;

	const product = await prismaClient.product.findUnique({
		where: { slug },
		include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
	});
	if (!product) return notFound();

	return (
		<div className="min-h-screen bg-zinc-50">
			<header className="border-b bg-white">
				<div className="mx-auto max-w-5xl px-6 py-6">
					<Link href="/" className="text-sm text-zinc-600 hover:underline">
						← Back to products
					</Link>
				</div>
			</header>
			<main className="mx-auto max-w-5xl px-6 py-10">
				<div className="grid grid-cols-1 gap-10 md:grid-cols-2">
					<div className="overflow-hidden rounded-lg bg-white p-2 shadow">
						<ProductGallery images={product.images} fallbackUrl={product.imageUrl} alt={product.name} />
					</div>
					<div>
						<p className="text-sm uppercase tracking-wide text-zinc-500">{product.category.name}</p>
						<h1 className="mt-2 text-3xl font-semibold">{product.name}</h1>
						<p className="mt-4 text-2xl font-semibold">${(product.priceCents / 100).toFixed(2)}</p>
						<p className="mt-6 text-zinc-700">{product.description}</p>
						<div className="mt-8">
							<AddToCartButton product={product} />
						</div>
					</div>
				</div>
			</main>
		</div>
	);
}

export async function generateStaticParams() {
	const products = await prismaClient.product.findMany({ select: { slug: true } });
	return products.map((p) => ({ slug: p.slug }));
}

