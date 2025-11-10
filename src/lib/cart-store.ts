export type CartItem = {
	id: string;
	slug: string;
	name: string;
	priceCents: number;
	imageUrl?: string | null;
	quantity: number;
};

export type CartState = {
	items: CartItem[];
};

const STORAGE_KEY = "storefront_cart_v1";

function readCart(): CartState {
	if (typeof window === "undefined") return { items: [] };
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		return raw ? (JSON.parse(raw) as CartState) : { items: [] };
	} catch {
		return { items: [] };
	}
}

function writeCart(state: CartState) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function getCart(): CartState {
	return readCart();
}

export function addToCart(item: Omit<CartItem, "quantity">, quantity = 1): CartState {
	const state = readCart();
	const existing = state.items.find((i) => i.id === item.id);
	if (existing) {
		existing.quantity += quantity;
	} else {
		state.items.push({ ...item, quantity });
	}
	writeCart(state);
	return state;
}

export function updateQuantity(productId: string, quantity: number): CartState {
	const state = readCart();
	state.items = state.items
		.map((i) => (i.id === productId ? { ...i, quantity } : i))
		.filter((i) => i.quantity > 0);
	writeCart(state);
	return state;
}

export function removeFromCart(productId: string): CartState {
	const state = readCart();
	state.items = state.items.filter((i) => i.id !== productId);
	writeCart(state);
	return state;
}

export function clearCart(): void {
	writeCart({ items: [] });
}

