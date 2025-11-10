import { prismaClient } from "@/lib/prisma";
import Link from "next/link";

export default async function AdminOrdersPage() {
	const orders = await prismaClient.order.findMany({
		orderBy: { createdAt: "desc" },
		include: { items: true, user: true },
	});
	return (
		<div className="min-h-screen bg-zinc-50">
			<main className="mx-auto max-w-5xl px-6 py-10">
				<h1 className="text-2xl font-semibold">Admin · Orders</h1>
				<p className="mt-1 text-sm text-zinc-600">Temporary admin page without auth.</p>
				<div className="mt-6 overflow-hidden rounded-lg border bg-white">
					<table className="w-full text-left text-sm">
						<thead className="bg-zinc-100">
							<tr>
								<th className="px-4 py-2">Order ID</th>
								<th className="px-4 py-2">Customer</th>
								<th className="px-4 py-2">Items</th>
								<th className="px-4 py-2">Total</th>
								<th className="px-4 py-2">Status</th>
							</tr>
						</thead>
						<tbody>
							{orders.map((o) => (
								<tr key={o.id} className="border-t">
									<td className="px-4 py-2">
										<Link href={`/order/${o.id}`} className="text-blue-600 hover:underline">
											{o.id.slice(0, 8)}…
										</Link>
									</td>
									<td className="px-4 py-2">{o.user.email}</td>
									<td className="px-4 py-2">{o.items.reduce((s, i) => s + i.quantity, 0)}</td>
									<td className="px-4 py-2">${(o.totalCents / 100).toFixed(2)}</td>
									<td className="px-4 py-2">{o.status}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</main>
		</div>
	);
}

