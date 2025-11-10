/* eslint-disable no-console */
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
	console.log('Seeding database...');

	// Ensure guest user for anonymous orders
	await prisma.user.upsert({
		where: { email: 'guest@example.com' },
		update: {},
		create: {
			email: 'guest@example.com',
			name: 'Guest',
			role: 'USER',
		},
	});

	await prisma.category.upsert({
		where: { slug: 'shoes' },
		update: {},
		create: { name: 'Shoes', slug: 'shoes' },
	});
	await prisma.category.upsert({
		where: { slug: 'shirts' },
		update: {},
		create: { name: 'Shirts', slug: 'shirts' },
	});
	await prisma.category.upsert({
		where: { slug: 'accessories' },
		update: {},
		create: { name: 'Accessories', slug: 'accessories' },
	});

	const shoesCategory = await prisma.category.findUnique({ where: { slug: 'shoes' } });
	const shirtsCategory = await prisma.category.findUnique({ where: { slug: 'shirts' } });

	const p1 = await prisma.product.upsert({
		where: { slug: 'running-sneakers' },
		update: {},
		create: {
			name: 'Running Sneakers',
			slug: 'running-sneakers',
			description: 'Lightweight running sneakers for everyday training.',
			priceCents: 7999,
			imageUrl: 'https://images.unsplash.com/photo-1528701800489-20be3c1f2c54?w=1200',
			categoryId: shoesCategory.id,
		},
	});
	const p2 = await prisma.product.upsert({
		where: { slug: 'classic-white-tee' },
		update: {},
		create: {
			name: 'Classic White Tee',
			slug: 'classic-white-tee',
			description: 'Premium cotton t-shirt with a perfect fit.',
			priceCents: 1999,
			imageUrl: 'https://images.unsplash.com/photo-1520975922284-2aa4f1a0f4d3?w=1200',
			categoryId: shirtsCategory.id,
		},
	});

	// Seed 5 images per product (skip if already present)
	const count1 = await prisma.productImage.count({ where: { productId: p1.id } });
	if (count1 === 0) {
		await prisma.productImage.createMany({
			data: [
				{ productId: p1.id, url: 'https://images.unsplash.com/photo-1528701800489-20be3c1f2c54?w=1600', sortOrder: 0 },
				{ productId: p1.id, url: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=1600', sortOrder: 1 },
				{ productId: p1.id, url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1600', sortOrder: 2 },
				{ productId: p1.id, url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1600', sortOrder: 3 },
				{ productId: p1.id, url: 'https://images.unsplash.com/flagged/photo-1556637640-2c80d3201be8?w=1600', sortOrder: 4 },
			],
		});
	}
	const count2 = await prisma.productImage.count({ where: { productId: p2.id } });
	if (count2 === 0) {
		await prisma.productImage.createMany({
			data: [
				{ productId: p2.id, url: 'https://images.unsplash.com/photo-1520975922284-2aa4f1a0f4d3?w=1600', sortOrder: 0 },
				{ productId: p2.id, url: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=1600', sortOrder: 1 },
				{ productId: p2.id, url: 'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=1600', sortOrder: 2 },
				{ productId: p2.id, url: 'https://images.unsplash.com/photo-1520975693411-d2d90d3dbe0a?w=1600', sortOrder: 3 },
				{ productId: p2.id, url: 'https://images.unsplash.com/photo-1521572267360-911a9c5c2f73?w=1600', sortOrder: 4 },
			],
		});
	}

	console.log('Seed complete.');
}

main()
	.catch((e) => {
		console.error(e);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});

