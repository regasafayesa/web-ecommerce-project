import { NextRequest, NextResponse } from "next/server";
import { prismaClient } from "@/lib/prisma";

type RequestBody = {
	items: Array<{ id: string; quantity: number }>;
};

export async function POST(req: NextRequest) {
	try {
		const body = (await req.json()) as RequestBody;
		if (!body?.items?.length) {
			return NextResponse.json({ error: "No items" }, { status: 400 });
		}

		const productIds = body.items.map((i) => i.id);
		const products = await prismaClient.product.findMany({
			where: { id: { in: productIds } },
		});
		if (products.length !== productIds.length) {
			return NextResponse.json({ error: "Invalid products" }, { status: 400 });
		}

		const itemsData = body.items.map((i) => {
			const p = products.find((pp) => pp.id === i.id)!;
			return {
				productId: p.id,
				name: p.name,
				priceCents: p.priceCents,
				quantity: Math.max(1, Math.floor(i.quantity || 1)),
			};
		});
		const totalCents = itemsData.reduce((sum, it) => sum + it.priceCents * it.quantity, 0);

		const guest = await prismaClient.user.findUnique({ where: { email: "guest@example.com" } });
		if (!guest) {
			return NextResponse.json({ error: "Guest user missing" }, { status: 500 });
		}

		const order = await prismaClient.order.create({
			data: {
				userId: guest.id,
				totalCents,
				status: "PENDING",
				items: {
					createMany: {
						data: itemsData,
					},
				},
			},
			select: { id: true },
		});

		return NextResponse.json({ id: order.id }, { status: 201 });
	} catch (e) {
		return NextResponse.json({ error: "Server error" }, { status: 500 });
	}
}

