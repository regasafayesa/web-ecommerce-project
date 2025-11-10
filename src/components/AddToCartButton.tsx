"use client";

import { useCallback, useState } from "react";
import { addToCart } from "@/lib/cart-store";

type Props = {
	product: {
		id: string;
		slug: string;
		name: string;
		priceCents: number;
		imageUrl?: string | null;
	};
};

export function AddToCartButton({ product }: Props) {
	const [adding, setAdding] = useState(false);
	const [added, setAdded] = useState(false);

	const onAdd = useCallback(() => {
		setAdding(true);
		addToCart(
			{
				id: product.id,
				slug: product.slug,
				name: product.name,
				priceCents: product.priceCents,
				imageUrl: product.imageUrl,
			},
			1
		);
		setAdding(false);
		setAdded(true);
		setTimeout(() => setAdded(false), 1200);
	}, [product]);

	return (
		<button
			type="button"
			onClick={onAdd}
			disabled={adding}
			className="inline-flex items-center rounded-md bg-black px-6 py-3 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60"
		>
			{added ? "Added!" : adding ? "Adding..." : "Add to cart"}
		</button>
	);
}

