import Link from "next/link";
import { notFound } from "next/navigation";
import { prismaClient } from "@/lib/prisma";

type PageProps = {
	params: Promise<{ id: string }>;
};

export default async function OrderConfirmationPage(props: PageProps) {
	const { id } = await props.params;

	const order = await prismaClient.order.findUnique({
		where: { id },
		include: { items: true },
	});
	if (!order) return notFound();

	return (
		<div className="min-h-screen bg-zinc-50">
			<main className="mx-auto max-w-3xl px-6 py-16">
				<h1 className="text-2xl font-semibold">Order placed</h1>
				<p className="mt-2 text-zinc-600">Order ID: {order.id}</p>
				<div className="mt-8 rounded-lg border bg-white p-6">
					<h2 className="mb-4 font-medium">Items</h2>
					<ul className="space-y-3">
						{order.items.map((it) => (
							<li key={it.id} className="flex items-center justify-between">
								<div>
									<p className="font-medium">{it.name}</p>
									<p className="text-sm text-zinc-500">x{it.quantity}</p>
								</div>
								<p className="font-medium">${(it.priceCents / 100).toFixed(2)}</p>
							</li>
						))}
					</ul>
					<div className="mt-6 flex items-center justify-between border-t pt-4">
						<p className="text-zinc-600">Total</p>
						<p className="text-lg font-semibold">${(order.totalCents / 100).toFixed(2)}</p>
					</div>
				</div>
				<Link href="/" className="mt-8 inline-block text-sm text-blue-600 hover:underline">
					Continue shopping
				</Link>
			</main>
		</div>
	);
}

