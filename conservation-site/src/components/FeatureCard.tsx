import Image from "next/image";
import Link from "next/link";

type FeatureCardProps = {
  href: string;
  title: string;
  description: string;
  imageSrc: string;
};

export default function FeatureCard({
  href,
  title,
  description,
  imageSrc,
}: FeatureCardProps) {
  return (
    <Link
      href={href}
      className="group relative block aspect-[4/3] overflow-hidden rounded-lg bg-canopy shadow-sm transition duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fern motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-xl sm:aspect-[4/5]"
    >
      <Image
        src={imageSrc}
        alt=""
        fill
        sizes="(min-width: 640px) 33vw, 100vw"
        className="object-cover transition duration-500 ease-out motion-safe:group-hover:scale-105"
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(31, 77, 54, 0.95) 0%, rgba(31, 77, 54, 0.75) 35%, rgba(31, 77, 54, 0.1) 70%, transparent)",
        }}
      />
      <div className="absolute inset-0 bg-canopy/0 transition duration-300 group-hover:bg-canopy/25" />

      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <h3 className="card-title font-display text-2xl font-bold text-white"
         style={{
    textShadow: "0 1px 3px rgba(0, 0, 0, 0.7), 0 0 14px rgba(0, 0, 0, 0.5)",
  }}>{title}</h3>
        <p className="mt-1 max-w-xs text-sm text-white/90">{description}</p>
      </div>
    </Link>
  );
}