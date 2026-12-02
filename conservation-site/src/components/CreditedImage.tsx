

type CreditedImageProps = {
  image: {
    url: string;
    alt: string;
    creator: string;
    license: string;
    licenseUrl: string | null;
    sourceUrl: string | null;
  };
  sizes: string;
  className?: string;
};

export default function CreditedImage({
  image,
  sizes,
  className = "",
}: CreditedImageProps) {
  return (
    <figure className={className}>
      <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-moss">
        <img
          src={image.url}
          alt={image.alt}
          sizes={sizes}
          className="object-cover"
        />
      </div>
      <figcaption className="mt-2 text-xs text-ink/70">
        Photo:{" "}
        {image.sourceUrl ? (
          <a
            href={image.sourceUrl}
            className="underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            {image.creator}
          </a>
        ) : (
          image.creator
        )}{" "}
        ·{" "}
        {image.licenseUrl ? (
          <a
            href={image.licenseUrl}
            className="underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            {image.license}
          </a>
        ) : (
          image.license
        )}
      </figcaption>
    </figure>
  );
}