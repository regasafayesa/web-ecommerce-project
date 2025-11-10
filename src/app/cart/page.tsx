"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { CartItem, getCart, removeFromCart, updateQuantity, clearCart } from "@/lib/cart-store";
import { useRouter } from "next/navigation";

export default function CartPage() {
	const [items, setItems] = useState<CartItem[]>([]);
	const router = useRouter();

	useEffect(() => {
		setItems(getCart().items);
	}, []);

	const totalCents = useMemo(
		() => items.reduce((sum, i) => sum + i.priceCents * i.quantity, 0),
		[items]
	);

	return (
		<div className="min-h-screen bg-zinc-50">
			<main className="mx-auto max-w-5xl px-6 py-10">
				<h1 className="text-2xl font-semibold">Your cart</h1>
				{items.length === 0 ? (
					<div className="mt-8 rounded-lg border bg-white p-6">
						<p className="text-zinc-700">Your cart is empty.</p>
						<Link href="/" className="mt-4 inline-block text-sm text-blue-600 hover:underline">
							Continue shopping
						</Link>
					</div>
				) : (
					<div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
						<ul className="lg:col-span-2 space-y-4">
							{items.map((item) => (
								<li key={item.id} className="rounded-lg border bg-white p-4 flex gap-4">
									<div className="h-20 w-28 overflow-hidden rounded bg-zinc-100">
										{/* eslint-disable-next-line @next/next/no-img-element */}
										{item.imageUrl ? <img src={item.imageUrl} className="h-full w-full object-cover" alt={item.name} /> : null}
									</div>
									<div className="flex-1">
										<div className="flex items-start justify-between gap-3">
											<div>
												<h3 className="font-medium">{item.name}</h3>
												<p className="text-sm text-zinc-500">${(item.priceCents / 100).toFixed(2)}</p>
											</div>
											<button
												type="button"
												className="text-sm text-red-600 hover:underline"
												onClick={() => {
													setItems(removeFromCart(item.id).items);
												}}
											>
												Remove
											</button>
										</div>
										<div className="mt-3">
											<label className="text-sm text-zinc-600">Quantity</label>
											<input
												type="number"
												min={1}
												value={item.quantity}
												onChange={(e) => {
													const q = Math.max(1, parseInt(e.target.value || "1", 10));
													setItems(updateQuantity(item.id, q).items);
												}}
												className="ml-2 w-20 rounded border px-2 py-1"
											/>
										</div>
									</div>
								</li>
							))}
						</ul>
						<aside className="rounded-lg border bg-white p-6 h-max">
							<div className="flex items-center justify-between">
								<p className="text-zinc-600">Subtotal</p>
								<p className="text-lg font-semibold">${(totalCents / 100).toFixed(2)}</p>
							</div>
							<p className="mt-1 text-sm text-zinc-500">Taxes and shipping calculated at checkout.</p>
							<form
								onSubmit={async (e) => {
									e.preventDefault();
									const res = await fetch("/api/orders", {
										method: "POST",
										headers: { "Content-Type": "application/json" },
										body: JSON.stringify({
											items: items.map((i) => ({ id: i.id, quantity: i.quantity })),
										}),
									});
									if (!res.ok) {
										alert("Failed to place order");
										return;
									}
									const data = (await res.json()) as { id: string };
									clearCart();
									setItems([]);
									router.push(`/order/${data.id}`);
								}}
							>
								<button
									type="submit"
									className="mt-6 w-full rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
								>
									Place order
								</button>
							</form>
						</aside>
					</div>
				)}
			</main>
		</div>
	);
}

