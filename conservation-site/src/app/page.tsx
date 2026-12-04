import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import FeatureCard from "@/components/FeatureCard";
import CreditedImage from "@/components/CreditedImage";
import { get } from "http";
const features = [
  {
    href: "/species",
    title: "Species",
    description: "Meet the animals at risk and see how their numbers are changing.",
    imageSrc: "/images/species.jpg",
  },
  {
    href: "/organizations",
    title: "Organizations",
    description: "Find the groups protecting them and ways to support their work.",
    imageSrc: "/images/organizations.jpg",
  },
  {
    href: "/threats",
    title: "Threats",
    description: "Understand what is pushing wildlife toward extinction.",
    imageSrc: "/images/threats.jpg",
  },
];

async function getAtRisk(){
  'use cache'
  return prisma.species.findMany({
  where: { status: { in: ["CRITICALLY_ENDANGERED", "ENDANGERED"] } },
  orderBy: { createdAt: "desc" },
  take: 3,
}
  )
}

async function getSuccessStory(){
  'use cache'
  return prisma.article.findFirst({
    where: { type: "SUCCESS_STORY" },include:{image :true}
  })
}

async function getNews(){
  'use cache'
  return prisma.article.findMany({
  where: { type: "NEWS" },
  orderBy: { publishedAt: "desc" },
  take: 3,
});
}

export default async function Home() {
  const atRisk = await getAtRisk();
  const successStory = await getSuccessStory();

  const news = await getNews()
  


  return (
    <main className="mx-auto max-w-5xl px-8 py-12">
      <section>
        <Hero/>
        
        
      </section>

      <section className="mt-12 grid gap-6 sm:grid-cols-3">
        
  {features.map((feature, index) => (
    <Reveal key={feature.href} delay={index * 120}>
      <FeatureCard {...feature} />
    </Reveal>
  ))}
</section>
<section className="mt-12">
<h2 className="text-2xl">Latest News</h2>
<div className="mt-6 grid sm:grid-cols-2 gap-5" >
  <div className=" sm:border-r sm:pr-10 " >
    <h3 className="text-xl font-semibold">Featured Success Story</h3>
    <Link href={successStory?.sourceUrl || "#"} target="_blank" className="block rounded border border-moss p-4 hover:border-fern">
    
    <div className="relative mt-3 aspect-[16/9] overflow-hidden rounded">
    {successStory?.image &&(
  <CreditedImage
    image = {successStory.image}
    sizes="(min-width: 640px) 50vw, 100vw"
    className="object-cover"
  />)}
</div>
    <h3 className="font-semibold">{successStory?.title}</h3>
    <p className="text-sm  text-ink/70"> {successStory?.sourceName}</p>
    <p className="mt-2 text-sm">{successStory?.summary}</p>
  </Link>  
  </div>

  <div> 
    <h3 className="text-xl font-semibold">Other News</h3>
    { news.map((article) => (
    <Link
              key={article.id}
              href={article.sourceUrl || "#"}
              target="_blank"
              className=" block rounded border border-moss p-4 hover:border-fern "
            >
              <h3 className="font-semibold">{article.title}</h3>
              <p className="text-sm capitalize text-ink/70">
                {article.sourceName}
              </p>
              <p className="mt-2 text-sm">{article.summary}</p>
            </Link>))}
  </div>
</div>
</section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">Most at risk</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {atRisk.map((species) => (
            <Link
              key={species.id}
              href={`/species/${species.slug}`}
              className="rounded border border-moss p-4 hover:border-fern"
            >
              <h3 className="font-semibold">{species.commonName}</h3>
              <p className="text-sm capitalize text-ink/70">
                {species.status.replace(/_/g, " ").toLowerCase()}
              </p>
              <p className="mt-2 text-sm">{species.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}