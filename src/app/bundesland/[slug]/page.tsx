import Link from "next/link"
import { notFound } from "next/navigation"
import { BUNDESLAENDER } from "@/data/bundeslaender"
import { prisma } from "@/lib/prisma"
import { DormCard } from "@/components/dorm-card"

interface Props {
	params: Promise<{ slug: string }>
}

const BundeslandPage = async ({ params }: Props) => {
	const { slug } = await params
	const bundeslandInfo = BUNDESLAENDER.find((bl) => bl.slug === slug)
	if (!bundeslandInfo) notFound()

	let dorms: any[] = []
	try {
		dorms = await prisma.dorm.findMany({
			where: { bundesland: { slug } },
			include: { city: true, bundesland: true },
			orderBy: { avgOverall: "desc" }
		})
	} catch {
		// DB not available yet — show empty state
	}

	return (
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
			<nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
				<Link href="/" className="hover:text-primary-600">Startseite</Link>
				<span>/</span>
				<span className="text-gray-900 font-medium">{bundeslandInfo.name}</span>
			</nav>

			<div className="mb-8">
				<h1 className="text-3xl font-bold text-gray-900 mb-2">
					Studentenwohnheime in {bundeslandInfo.name}
				</h1>
				<p className="text-gray-600">
					{dorms.length} {dorms.length === 1 ? "Wohnheim" : "Wohnheime"} gefunden
					{bundeslandInfo.capital && ` — Landeshauptstadt: ${bundeslandInfo.capital}`}
				</p>
			</div>

			{dorms.length > 0 ? (
				<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
					{dorms.map((dorm) => (
						<DormCard key={dorm.id} dorm={dorm} />
					))}
				</div>
			) : (
				<div className="text-center py-16 bg-white rounded-xl border border-gray-200">
					<span className="text-5xl mb-4 block">🏗️</span>
					<h2 className="text-xl font-bold text-gray-900 mb-2">Noch keine Wohnheime</h2>
					<p className="text-gray-600 mb-4">
						Wir arbeiten daran, Wohnheime in {bundeslandInfo.name} hinzuzufügen.
					</p>
					<Link
						href="/dorms"
						className="inline-block bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
					>
						Alle Wohnheime ansehen
					</Link>
				</div>
			)}
		</div>
	)
}

export default BundeslandPage
