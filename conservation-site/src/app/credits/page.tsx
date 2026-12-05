import { prisma } from "@/lib/prisma";


async function getImages() {
  'use cache'
 return  prisma.image.findMany({
    orderBy: { creator: "asc" },
  })
}


export default async function CreditsPage() {
  const images = await  getImages();

  return (
    <main className="mx-auto max-w-3xl px-8 py-12">
      <h1 className="text-3xl font-bold">Image credits</h1>
      <p className="mt-2 text-ink/80">
        Every photo on this site is used under the license shown below.
      </p>

      <ul className="mt-8 space-y-4">
        {images.map((image) => (
          <li key={image.id} className="border-b border-moss pb-4 text-sm">
            <p className="font-medium">{image.alt}</p>
            <p className="text-ink/70">
              {image.creator} · {image.license}
              {image.sourceUrl && (
                <>
                  {" · "}
                  <a href={image.sourceUrl} className="underline">
                    Source
                  </a>
                </>
              )}
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}