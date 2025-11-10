"use client";

import { useState } from "react";

type Props = {
	images: { url: string }[];
	fallbackUrl?: string | null;
	alt: string;
};

export function ProductGallery({ images, fallbackUrl, alt }: Props) {
	const all = images.length > 0 ? images : fallbackUrl ? [{ url: fallbackUrl }] : [];
	const [index, setIndex] = useState(0);
	const current = all[index] ?? all[0];
	return (
		<div>
			<div className="aspect-video w-full overflow-hidden rounded-md bg-zinc-100">
				{/* eslint-disable-next-line @next/next/no-img-element */}
				{current ? <img src={current.url} alt={alt} className="h-full w-full object-cover" /> : null}
			</div>
			{all.length > 1 ? (
				<div className="mt-3 grid grid-cols-5 gap-2">
					{all.map((img, i) => (
						// eslint-disable-next-line jsx-a11y/alt-text, @next/next/no-img-element
						<img
							key={img.url}
							src={img.url}
							onClick={() => setIndex(i)}
							className={`h-16 w-full cursor-pointer rounded object-cover ${i === index ? "ring-2 ring-black" : "ring-1 ring-zinc-200"}`}
						/>
					))}
				</div>
			) : null}
		</div>
	);
}

