import ArticleList from "@/components/ArticleList";
import { prisma } from "@/lib/prisma";

async function getArticles() {
  'use cache'
 return prisma.article.findMany({
    where: { type: "NEWS" },
    orderBy: { publishedAt: "desc" },
    include: { species: { select: { slug: true, commonName: true } } },
  })
}


export default async function NewsPage() {
  const articles = await getArticles() ;

  return (
    <main className="mx-auto max-w-5xl px-8 py-12">
      <h1 className="text-3xl font-bold">News</h1>
      <p className="mt-2 text-ink/80">
        The latest from the world of wildlife conservation.
      </p>
      <ArticleList articles={articles} />
    </main>
  );
}