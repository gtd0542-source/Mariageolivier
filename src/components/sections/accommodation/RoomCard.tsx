import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import type { ImageAsset } from "@/data/images";

type RoomCardProps = {
  name: string;
  description: string;
  capacity: string;
  price: string;
  amenities: string[];
  image: ImageAsset;
  delay?: number;
  soldOut?: boolean;
  onReserve: () => void;
};

export function RoomCard({
  name,
  description,
  capacity,
  price,
  amenities,
  image,
  delay = 0,
  soldOut = false,
  onReserve,
}: RoomCardProps) {
  return (
    <Reveal delay={delay} className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl text-charcoal">{name}</h3>
          <span className="shrink-0 rounded-full bg-mist px-3 py-1 font-display text-sm text-gold-deep">
            {price}
          </span>
        </div>
        <p className="mt-2 font-body text-sm text-stone">{description}</p>
        <p className="mt-3 font-body text-sm font-medium text-sage-dark">
          Capacité : {capacity}
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {amenities.map((amenity) => (
            <li
              key={amenity}
              className="rounded-full bg-mist px-3 py-1 font-body text-xs text-charcoal"
            >
              {amenity}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={onReserve}
          disabled={soldOut}
          className="mt-6 w-full cursor-pointer rounded-full border border-gold-deep px-6 py-2.5 font-body text-sm uppercase tracking-[0.15em] text-gold-deep transition-colors enabled:hover:bg-gold-deep enabled:hover:text-white disabled:cursor-not-allowed disabled:border-sand disabled:bg-mist disabled:text-stone"
        >
          {soldOut ? "Complet" : "Réserver"}
        </button>
      </div>
    </Reveal>
  );
}
