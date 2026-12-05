import Link from "next/link";


export default function SiteFooter() {
  return (
    <footer className="mt-16 bg-canopy text-white/80">
      <div className="mx-auto max-w-5xl px-8 py-10 text-sm">
        <p className="font-display text-lg font-bold text-white">Animal Horizons
        </p>
        <p className="mt-2 max-w-prose">
          Conservation status and population figures are drawn from published
          sources such as IUCN Red List assessments.
        </p>
        <p className="mt-4">
  <Link href="/credits" className="underline hover:text-white">
    Image credits
  </Link>
</p>
      </div>
    </footer>
  );
}