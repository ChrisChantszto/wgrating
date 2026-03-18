import Link from "next/link"
import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { StarRating } from "@/components/star-rating"
import { RatingBar } from "@/components/rating-bar"
import { ReviewCard } from "@/components/review-card"
import { ReviewForm } from "@/components/review-form"
import { RATING_CATEGORIES } from "@/data/bundeslaender"

interface Props {
	params: Promise<{ id: string }>
}

const ratingFieldMap: Record<string, string> = {
	ratingOverall: "avgOverall",
	ratingLocation: "avgLocation",
	ratingRoomQuality: "avgRoomQuality",
	ratingPriceValue: "avgPriceValue",
	ratingInternet: "avgInternet",
	ratingFacilities: "avgFacilities",
	ratingManagement: "avgManagement",
	ratingNoise: "avgNoise",
	ratingCommunity: "avgCommunity"
}

const DormDetailPage = async ({ params }: Props) => {
	const { id: slug } = await params

	let dorm: any = null
	try {
		dorm = await prisma.dorm.findUnique({
			where: { slug },
			include: {
				city: true,
				bundesland: true,
				reviews: {
					orderBy: { createdAt: "desc" },
					take: 50
				}
			}
		})
	} catch {
		notFound()
	}

	if (!dorm) notFound()

	const rentDisplay = dorm.rentMin && dorm.rentMax
		? `€${dorm.rentMin}–€${dorm.rentMax}`
		: dorm.rentMin
			? `ab €${dorm.rentMin}`
			: "k.A."

	return (
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
			{/* Breadcrumb */}
			<nav className="flex items-center gap-2 text-sm text-gray-500 mb-6 flex-wrap">
				<Link href="/" className="hover:text-primary-600">Startseite</Link>
				<span>/</span>
				<Link href={`/bundesland/${dorm.bundesland.slug}`} className="hover:text-primary-600">
					{dorm.bundesland.name}
				</Link>
				<span>/</span>
				<span className="text-gray-900 font-medium">{dorm.name}</span>
			</nav>

			{/* Header */}
			<div className="bg-white rounded-xl border border-gray-200 p-6 mb-6 shadow-sm">
				<div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
					<div>
						<h1 className="text-3xl font-bold text-gray-900 mb-2">{dorm.name}</h1>
						<p className="text-gray-600 mb-3">
							📍 {dorm.address}, {dorm.zipCode} {dorm.city.name}
						</p>
						<div className="flex flex-wrap gap-2 mb-3">
							<span className="inline-flex items-center gap-1 text-sm bg-primary-50 text-primary-700 px-3 py-1 rounded-full">
								🏢 {dorm.operator}
							</span>
							<span className="inline-flex items-center gap-1 text-sm bg-green-50 text-green-700 px-3 py-1 rounded-full">
								💰 {rentDisplay}/Monat
							</span>
							{dorm.totalPlaces && (
								<span className="inline-flex items-center gap-1 text-sm bg-purple-50 text-purple-700 px-3 py-1 rounded-full">
									🛏️ {dorm.totalPlaces} Plätze
								</span>
							)}
						</div>
						{dorm.roomTypes.length > 0 && (
							<div className="flex flex-wrap gap-2">
								{dorm.roomTypes.map((type: string) => (
									<span key={type} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
										{type}
									</span>
								))}
							</div>
						)}
					</div>
					<div className="shrink-0 text-center lg:text-right">
						{dorm.reviewCount > 0 ? (
							<>
								<div className="text-4xl font-bold text-primary-600 mb-1">
									{dorm.avgOverall.toFixed(1)}
								</div>
								<StarRating rating={dorm.avgOverall} size="lg" showValue={false} />
								<p className="text-sm text-gray-500 mt-1">
									{dorm.reviewCount} {dorm.reviewCount === 1 ? "Bewertung" : "Bewertungen"}
								</p>
							</>
						) : (
							<p className="text-gray-400 italic">Noch nicht bewertet</p>
						)}
					</div>
				</div>

				{dorm.website && (
					<a
						href={dorm.website}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center gap-1 text-primary-600 hover:text-primary-700 text-sm mt-3"
					>
						🌐 Offizielle Webseite →
					</a>
				)}

				{dorm.amenities.length > 0 && (
					<div className="mt-4 pt-4 border-t border-gray-100">
						<h3 className="text-sm font-semibold text-gray-700 mb-2">Ausstattung</h3>
						<div className="flex flex-wrap gap-2">
							{dorm.amenities.map((a: string) => (
								<span key={a} className="text-sm bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
									{a}
								</span>
							))}
						</div>
					</div>
				)}
			</div>

			<div className="grid lg:grid-cols-3 gap-6">
				{/* Rating breakdown (sidebar) */}
				<div className="lg:col-span-1">
					<div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm sticky top-20">
						<h2 className="font-bold text-lg text-gray-900 mb-4">Bewertungsübersicht</h2>
						{dorm.reviewCount > 0 ? (
							<div className="space-y-3">
								{RATING_CATEGORIES.map((cat) => (
									<RatingBar
										key={cat.key}
										label={cat.label}
										icon={cat.icon}
										value={dorm[ratingFieldMap[cat.key]] ?? 0}
									/>
								))}
							</div>
						) : (
							<p className="text-gray-400 text-sm italic">
								Noch keine Bewertungen vorhanden. Sei der Erste!
							</p>
						)}
					</div>
				</div>

				{/* Reviews + form */}
				<div className="lg:col-span-2 space-y-6">
					{/* Tips section (like OSU explorer) */}
					{dorm.reviews.some((r: any) => r.tips) && (
						<div className="bg-accent-50 rounded-xl border border-amber-200 p-5">
							<h2 className="font-bold text-lg text-amber-800 mb-3">
								💡 Tipps von Bewohnern
							</h2>
							<ul className="space-y-2">
								{dorm.reviews
									.filter((r: any) => r.tips)
									.map((r: any) => (
										<li key={r.id} className="text-sm text-amber-900 flex gap-2">
											<span className="text-amber-500 shrink-0">•</span>
											<span>{r.tips}</span>
										</li>
									))}
							</ul>
						</div>
					)}

					{/* Reviews */}
					<div>
						<h2 className="font-bold text-xl text-gray-900 mb-4">
							Bewertungen ({dorm.reviewCount})
						</h2>
						{dorm.reviews.length > 0 ? (
							<div className="space-y-4">
								{dorm.reviews.map((review: any) => (
									<ReviewCard
										key={review.id}
										review={{
											...review,
											createdAt: review.createdAt.toISOString()
										}}
									/>
								))}
							</div>
						) : (
							<div className="text-center py-8 bg-gray-50 rounded-xl">
								<span className="text-4xl block mb-2">📝</span>
								<p className="text-gray-500">
									Noch keine Bewertungen. Teile deine Erfahrung!
								</p>
							</div>
						)}
					</div>

					{/* Review form */}
					<ReviewForm dormId={dorm.id} dormName={dorm.name} />
				</div>
			</div>
		</div>
	)
}

export default DormDetailPage
