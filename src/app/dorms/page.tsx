import { Suspense } from "react"
import Link from "next/link"
import { prisma } from "@/lib/prisma"
import { DormCard } from "@/components/dorm-card"
import { DormSearch } from "@/components/dorm-search"

interface Props {
	searchParams: Promise<{
		q?: string
		bundesland?: string
		sort?: string
	}>
}

const buildOrderBy = (sort: string | undefined) => {
	switch (sort) {
		case "reviews": return { reviewCount: "desc" as const }
		case "price-low": return { rentMin: "asc" as const }
		case "price-high": return { rentMax: "desc" as const }
		case "newest": return { createdAt: "desc" as const }
		case "top":
		case "rating":
		default: return { avgOverall: "desc" as const }
	}
}

const DormsPage = async ({ searchParams }: Props) => {
	const { q, bundesland, sort } = await searchParams

	let dorms: any[] = []
	try {
		const where: any = {}
		if (q) {
			where.OR = [
				{ name: { contains: q, mode: "insensitive" } },
				{ city: { name: { contains: q, mode: "insensitive" } } },
				{ operator: { contains: q, mode: "insensitive" } }
			]
		}
		if (bundesland) {
			where.bundesland = { slug: bundesland }
		}

		dorms = await prisma.dorm.findMany({
			where,
			include: { city: true, bundesland: true },
			orderBy: buildOrderBy(sort),
			take: 50
		})
	} catch {
		// DB not available — show empty state
	}

	return (
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
			<nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
				<Link href="/" className="hover:text-primary-600">Startseite</Link>
				<span>/</span>
				<span className="text-gray-900 font-medium">Wohnheime</span>
			</nav>

			<h1 className="text-3xl font-bold text-gray-900 mb-6">
				Studentenwohnheime durchsuchen
			</h1>

			<Suspense fallback={<div className="h-16 bg-gray-100 rounded-xl animate-pulse" />}>
				<DormSearch />
			</Suspense>

			{dorms.length > 0 ? (
				<>
					<p className="text-sm text-gray-500 mb-4">
						{dorms.length} {dorms.length === 1 ? "Ergebnis" : "Ergebnisse"} gefunden
					</p>
					<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
						{dorms.map((dorm) => (
							<DormCard key={dorm.id} dorm={dorm} />
						))}
					</div>
				</>
			) : (
				<div className="text-center py-16 bg-white rounded-xl border border-gray-200">
					<span className="text-5xl mb-4 block">🔍</span>
					<h2 className="text-xl font-bold text-gray-900 mb-2">Keine Wohnheime gefunden</h2>
					<p className="text-gray-600 mb-4">
						{q
							? `Keine Ergebnisse für "${q}". Versuche eine andere Suche.`
							: "Datenbank wird gerade aufgebaut. Bald gibt es hier Wohnheime!"}
					</p>
				</div>
			)}
		</div>
	)
}

export default DormsPage
