import Link from "next/link";
import { prismaClient } from "@/lib/prisma";

export default async function Home() {
	const products = await prismaClient.product.findMany({
		orderBy: { createdAt: "desc" },
		include: { category: true },
	});

	return (
		<div className="min-h-screen bg-zinc-50 font-sans text-zinc-900">
			<header className="border-b bg-white">
				<div className="mx-auto max-w-5xl px-6 py-6">
					<h1 className="text-2xl font-semibold">Storefront</h1>
				</div>
			</header>
			<main className="mx-auto max-w-5xl px-6 py-10">
				<h2 className="mb-6 text-xl font-semibold">Latest products</h2>
				<ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{products.map((p) => (
						<li key={p.id} className="rounded-lg border bg-white p-4 shadow-sm">
							<div className="mb-3 aspect-video w-full overflow-hidden rounded-md bg-zinc-100">
								{p.imageUrl ? (
									// eslint-disable-next-line @next/next/no-img-element
									<img src={p.imageUrl} alt={p.name} className="h-full w-full object-cover" />
								) : null}
							</div>
							<div className="flex items-center justify-between">
								<div>
									<h3 className="text-base font-medium">{p.name}</h3>
									<p className="text-sm text-zinc-500">{p.category.name}</p>
								</div>
								<span className="font-semibold">
									${(p.priceCents / 100).toFixed(2)}
								</span>
							</div>
							<div className="mt-4">
								<Link
									href={`/products/${p.slug}`}
									className="inline-flex items-center rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
								>
									View details
								</Link>
							</div>
						</li>
					))}
				</ul>
			</main>
		</div>
	);
}
