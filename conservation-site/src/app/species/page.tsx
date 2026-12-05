import { prisma } from "@/lib/prisma";
import Link from "next/link";


const statusOptions = [
  { value: "CRITICALLY_ENDANGERED", label: "Critically endangered" },
  { value: "ENDANGERED", label: "Endangered" },
  { value: "VULNERABLE", label: "Vulnerable" },
  { value: "NEAR_THREATENED", label: "Near threatened" },
  { value: "LEAST_CONCERN", label: "Least concern" },
  { value: "EXTINCT_IN_THE_WILD", label: "Extinct in the wild" },
] as const;



async function getSpecies(q:string|undefined, status : string|undefined){
  'use cache'
  const selectedStatus = statusOptions.find((option) => option.value === status);
  return prisma.species.findMany({
    where: {
      ...(q
        ? {
            OR: [
              { commonName: { contains: q, mode: "insensitive" } },
              { scientificName: { contains: q, mode: "insensitive" } },
            ],
          }
        : {}),
      ...(selectedStatus ? { status: selectedStatus.value } : {}),
    },
    orderBy: { commonName: "asc" },
  })
}

export default async function SpeciesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  const { q, status } = await searchParams;
  const selectedStatus = statusOptions.find((option) => option.value === status);

  const speciesList = await getSpecies(q,status) ;
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Species</h1>
      <form className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
  <input
    type="search"
    name="q"
    defaultValue={q}
    placeholder="Search by name..."
    className="rounded border border-moss p-3 hover:border-fern"
  />
  <select
    name="status"
    defaultValue={selectedStatus?.value ?? ""}
    className="rounded border border-moss bg-white p-3 hover:border-fern"
  >
    <option value="">All statuses</option>
    {statusOptions.map((option) => (
      <option key={option.value} value={option.value}>
        {option.label}
      </option>
    ))}
  </select>
  <button
    type="submit"
    className="rounded bg-fern px-5 py-3 font-medium text-white hover:bg-canopy"
  >
    Search
  </button>
</form>
{speciesList.length === 0 && (
  <p className="mt-6 text-ink/70">No species match your search.</p>
)}
      <ul className="mt-6 space-y-4">
        {speciesList.map((species) => (
          <li key={species.id}>
            <h2 className="text-xl font-semibold">
  <Link href={`/species/${species.slug}`} className="hover:underline">
    {species.commonName}
  </Link>
</h2>
            <p className="text-sm italic text-ink/70">
              {species.scientificName} · {species.status}
            </p>
            <p className="mt-1">{species.summary}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}